import React, { useEffect, useRef } from 'react';
import { IChatProps } from '@/types/chat.types';

const Chat: React.FC<IChatProps> = ({ msg, setMsg, messages, handleSend, currentUserId }) => {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = bottomRef.current;
        if (container) {
            container.scrollIntoView({
                behavior: 'smooth'
            })
        }
    }, [messages]);

    const isSender = (fromId: string) => String(fromId) === String(currentUserId);
    return (
        <div className='h-full flex flex-col justify-between'>
            {/* Messages */}
            <div className='h-[52vh] overflow-y-auto'>
                {messages.length > 0 ? (
                    <div className="flex flex-col gap-3 p-3">
                        {messages.map((m) => (
                            <div key={m._id} className={`flex ${isSender(m.fromId) ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm text-gray-800 ${isSender(m.fromId) ? "bg-sky-100 rounded-br-sm" : "bg-gray-100 rounded-bl-sm"}`}>
                                    <p className="break-words">{m.message}</p>

                                    <p className="text-[10px] text-gray-400 text-right mt-1">
                                        {new Date(m.timestamp).toLocaleTimeString([], {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hour12: false,
                                        })}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center text-gray-400 text-sm h-full">
                        No messages yet. Say hello
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-2">
                <input
                    value={msg}
                    type="text"
                    placeholder="Enter message..."
                    onChange={(e) => {
                        setMsg(e.target.value)
                    }}
                    onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                        if (e.key === 'Enter') {
                            handleSend()
                        }
                    }}
                    className="flex-1 px-3 py-2 text-sm outline-none bg-transparent"
                />

                <button
                    onClick={handleSend}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors"
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default Chat;
