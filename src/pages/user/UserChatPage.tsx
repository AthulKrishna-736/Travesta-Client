import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useGetUserChatAccess, useGetUserChatMessages, useGetUserChatVendors } from '@/hooks/user/useChat';
import UserLayout from '@/components/layouts/UserLayout';
import ChatPage from '@/components/chat/ChatPage';
import ChatUserList from '@/components/chat/ChatUserList';
import { ChatItem, IChat, SendMessagePayload } from '@/types/chat.types';
import { getChatSocket } from '@/utils/socket';

const UserChatPage: React.FC = () => {
    const USER_ID = useSelector((state: RootState) => state.user.user?.id);
    const [msg, setMsg] = useState('');
    const [selectedVendor, setSelectedVendor] = useState<ChatItem | null>(null);
    const [searchText, setSearchText] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState(searchText);
    const [messages, setMessages] = useState<IChat[]>([]);

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(searchText), 400);
        return () => clearTimeout(handler);
    }, [searchText]);

    useEffect(() => {
        const socket = getChatSocket();

        if (!socket) return;

        const handleReceiveMessage = (payload: IChat) => {
            setMessages(prev => [...prev, payload]);
        };

        socket.on('receive_message', handleReceiveMessage);

        return () => {
            socket.off('receive_message', handleReceiveMessage);
        };
    }, []);


    const { isLoading: chatAccessLoading, error: chatAccessError } = useGetUserChatAccess();
    const { data: vendors, isLoading } = useGetUserChatVendors(debouncedSearch);
    const { data: oldMessagesData } = useGetUserChatMessages(selectedVendor?.id || '', !!selectedVendor);

    useEffect(() => {
        if (oldMessagesData) {
            setMessages(oldMessagesData);
        }
    }, [oldMessagesData]);

    const handleSelectUser = (vendor: ChatItem) => {
        setSelectedVendor(vendor);
    };

    const handleSendMessage = () => {
        const socket = getChatSocket();

        if (!msg.trim() || !selectedVendor || !socket) return;

        const payload: SendMessagePayload = {
            toId: selectedVendor.id,
            toRole: 'vendor',
            message: msg.trim()
        };

        socket.emit('send_message', payload);
        setMsg('');
    };

    return (
        <UserLayout>
            <div className="container mx-auto px-4 py-6 max-w-6xl">

                {chatAccessLoading ? (
                    <div>Loading....</div>
                ) : chatAccessError ? (
                    <div className="flex items-center justify-center w-full h-full">
                        <div className="p-50 bg-red-100 border border-red-300 rounded-md shadow-md text-center">
                            <h2 className="text-xl font-semibold text-red-700">
                                Chat Unavailable {chatAccessError.response?.data?.message}
                            </h2>
                        </div>
                    </div>
                ) : (
                    <div className="flex p-1 gap-4 rounded-sm">
                        <ChatUserList
                            isLoading={isLoading}
                            users={vendors ?? []}
                            selectedUser={selectedVendor}
                            handleSelectUser={handleSelectUser}
                            searchText={searchText}
                            setSearchText={setSearchText}
                        />

                        <ChatPage
                            selectedUser={selectedVendor!}
                            msg={msg}
                            setMsg={setMsg}
                            handleSend={handleSendMessage}
                            currentUserId={USER_ID as string}
                            combinedMessages={messages}
                        />
                    </div>
                )}
            </div>
        </UserLayout>
    );
};

export default UserChatPage;
