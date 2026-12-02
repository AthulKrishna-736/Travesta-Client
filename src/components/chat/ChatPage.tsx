import React from 'react';
import Chat from './Chat';
import { IChatPageProps } from '@/types/chat.types';
import EmptyState from '../common/EmptyState';

const ChatPage: React.FC<IChatPageProps> = ({ selectedUser, msg, setMsg, handleSend, currentUserId, combinedMessages }) => {
    return (
        <div className="w-full flex flex-col gap-2 bg-white rounded-sm p-1">
            {/* User Details */}
            <div className={`${selectedUser == null ? 'hidden' : ''} px-5 py-2 bg-white border-b-1`}>
                {selectedUser && (
                    <div className='flex items-center gap-2 '>
                        <div className="w-9 h-9 shrink-0 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-medium">
                            {selectedUser.firstName?.charAt(0).toUpperCase()}
                        </div>

                        <div className='font-medium text-gray-800'>
                            {selectedUser.firstName}
                        </div>
                    </div>
                )}
            </div>

            <div className="bg-white h-full p-5 flex flex-col">
                {selectedUser ? (
                    <Chat
                        msg={msg}
                        setMsg={setMsg}
                        messages={combinedMessages}
                        handleSend={handleSend}
                        currentUserId={currentUserId}
                    />
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <EmptyState
                            title="No conversation selected"
                            description="Select a user from the chat list to view messages and start a conversation."
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

export default ChatPage