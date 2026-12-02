import { TRoles } from "./authentication.types";

//chat model
export interface IChat {
    _id: string
    fromId: string;
    fromRole: TRoles;
    toId: string;
    toRole: TRoles;
    message: string;
    timestamp: string;
    isRead: boolean;
    createdAt?: Date;
    updateAt?: Date;
}

//chat types
export type TResponseChat = IChat;

//component props and types
export interface IChatUserList {
    isLoading: boolean;
    users: ChatItem[];
    selectedUser: ChatItem | null;
    handleSelectUser: (data: ChatItem) => void;
    searchText: string;
    setSearchText: (data: string) => void;
}

export interface IChatPageProps {
    selectedUser: ChatItem;
    msg: string;
    setMsg: (data: string) => void;
    handleSend: () => void;
    currentUserId: string;
    combinedMessages: IChat[];
}

export interface IChatProps {
    msg: string;
    setMsg: (msg: string) => void;
    messages: IChat[];
    handleSend: () => void;
    currentUserId: string;
}

export interface ChatItem {
    id: string;
    firstName: string;
    role: TRoles;
    lastMessage: string;
    lastMessageTime: number;
    unreadCount: number;
}


//socket types
export interface SendMessagePayload {
    toId: string;
    toRole: TRoles;
    message: string;
}

export interface TypingPayload {
    fromId: string;
    toId: string;
    toRole: TRoles;
}

export interface ReadReceiptPayload {
    messageId: string;
    toId: string;
    toRole: TRoles;
}


