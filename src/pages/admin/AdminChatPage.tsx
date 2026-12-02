import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useGetAdminChatMessages, useGetAdminUnreadChats, useGetChatVendors, useMarkMsgRead } from '@/hooks/user/useChat';
import ChatPage from '@/components/chat/ChatPage';
import { AdminLayout } from '@/components/layouts/AdminLayout';
import { ChatItem, IChat, SendMessagePayload } from '@/types/chat.types';
import ChatUserList from '@/components/chat/ChatUserList';
import { getChatSocket } from '@/utils/socket';


const AdminChatPage: React.FC = () => {
    const ADMIN_ID = useSelector((state: RootState) => state.user.user?.id);
    const [msg, setMsg] = useState('');
    const [selectedVendor, setSelectedVendor] = useState<ChatItem | null>(null);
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


    const { data: vendors, isLoading } = useGetChatVendors(debouncedSearch)
    const { data: oldMessagesData } = useGetAdminChatMessages(selectedVendor?.id || '', !!selectedVendor);
    const { mutate: markMessageAsRead } = useMarkMsgRead();
    const [messages, setMessages] = useState<IChat[] | []>([])

    useEffect(() => {
        if (oldMessagesData) {
            setMessages(oldMessagesData);
        }
    }, [oldMessagesData]);

    const handleSelectUser = (user: ChatItem) => {
        setSelectedVendor(user);
        markMessageAsRead(user.id);
    };

    const handleSendMessage = () => {
        const socket = getChatSocket();

        if (msg.trim().length == 0 || !selectedVendor || !socket) {
            return
        }

        const payload: SendMessagePayload = {
            toId: selectedVendor.id,
            toRole: selectedVendor.role,
            message: msg.trim()
        }

        socket.emit("send_message", payload)
        setMsg('');
    }

    return (
        <AdminLayout>
            <div className="min-h-screen bg-slate-100 p-6">
                <div className='max-w-7xl mx-auto flex flex-col gap-5'>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Chat</h1>
                    </div>

                    <div className='flex p-1 gap-4 rounded-sm'>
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
                            currentUserId={ADMIN_ID as string}
                            combinedMessages={messages}
                        />
                    </div>
                </div>
            </div>
        </AdminLayout >
    );
};

export default AdminChatPage;
