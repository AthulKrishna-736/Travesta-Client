import React, { useEffect, useState } from 'react';
import { useGetVendorChatCustomers, useGetVendorChatMessages } from '@/hooks/user/useChat';
import ChatPage from '@/components/chat/ChatPage';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import VendorLayout from '@/components/layouts/VendorLayout';
import { ChatItem, IChat, SendMessagePayload } from '@/types/chat.types';
import ChatUserList from '@/components/chat/ChatUserList';
import { getChatSocket } from '@/utils/socket';

const VendorChatPage: React.FC = () => {
    const VENDOR_ID = useSelector((state: RootState) => state.user.user?.id);
    const [msg, setMsg] = useState('');
    const [selectedUser, setSelectedUser] = useState<ChatItem | null>(null);
    const [searchText, setSearchText] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState(searchText);

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(searchText), 400);
        return () => clearTimeout(handler);
    }, [searchText]);

    useEffect(() => {
        const socket = getChatSocket();

        if (socket == null) {
            return
        }

        const handleReceiveMessage = (payload: IChat) => {
            setMessages((prev) => [...prev, payload]);
        };

        socket.on('receive_message', handleReceiveMessage)

        return () => { socket.off('receive_message', handleReceiveMessage) }
    }, [])

    const { data: users, isLoading } = useGetVendorChatCustomers(debouncedSearch);
    const { data: oldMessagesData } = useGetVendorChatMessages(selectedUser?.id || '', !!selectedUser);
    const [messages, setMessages] = useState<IChat[] | []>([])

    useEffect(() => {
        if (oldMessagesData) {
            setMessages(oldMessagesData);
        }
    }, [oldMessagesData]);

    const handleSelectUser = (user: ChatItem) => {
        setSelectedUser(user);
    };

    const handleSendMessage = () => {
        const socket = getChatSocket();
        if (msg.trim().length == 0 || !selectedUser || !socket) {
            return
        }

        const payload: SendMessagePayload = {
            toId: selectedUser.id,
            toRole: selectedUser.role,
            message: msg.trim()
        }

        socket.emit("send_message", payload)
        setMsg('');
    }

    return (
        <VendorLayout>
            <div className='flex p-1 gap-4 rounded-sm'>
                <ChatUserList
                    isLoading={isLoading}
                    users={users ?? []}
                    selectedUser={selectedUser}
                    handleSelectUser={handleSelectUser}
                    searchText={searchText}
                    setSearchText={setSearchText}
                />

                <ChatPage
                    selectedUser={selectedUser!}
                    msg={msg}
                    setMsg={setMsg}
                    handleSend={handleSendMessage}
                    currentUserId={VENDOR_ID as string}
                    combinedMessages={messages}
                />
            </div>
        </VendorLayout>
    );
};

export default VendorChatPage;
