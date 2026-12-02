import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getUserChatMessages, getChattedVendors, getUserUnreadChats, getUserChatAccess, MarkMsgRead } from '@/services/userService';
import { getChattedCustomers, getVendorChatMessages, getVendorUnreadChats } from '@/services/vendorService';
import { getAdminChatMessages, getAdminUnreadMsg, getChatVendors, getVendors } from '@/services/adminService';
import { ICustomError, TApiSuccessResponse } from '@/types/custom.types';
import { Socket } from 'socket.io-client';

//user
export const useGetUserChatMessages = (userId: string, enabled: boolean) => {
    return useQuery({
        queryKey: ['chat-history', userId],
        queryFn: () => getUserChatMessages(userId),
        staleTime: 5 * 60 * 1000,
        enabled,
        refetchOnWindowFocus: false,
        retry: false,
    });
};

export const useGetUserUnreadChats = (enabled: boolean) => {
    return useQuery({
        queryKey: ['unread-chats'],
        queryFn: getUserUnreadChats,
        staleTime: 60 * 1000,
        enabled,
        refetchOnWindowFocus: true,
        retry: false,
    });
}

export const useMarkMsgRead = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (receiverId: string) => MarkMsgRead(receiverId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['unread-chats'] })
        },
        onError: (error: ICustomError) => {
            console.log(error.message || 'Something went wrong');
        }
    })
}

export const useGetUserChatAccess = () => {
    return useQuery<TApiSuccessResponse, ICustomError>({
        queryKey: ['chat-access'],
        queryFn: getUserChatAccess,
        staleTime: 60 * 1000,
        refetchOnReconnect: true,
        refetchOnWindowFocus: true,
        retry: false,
    });
}

export const useGetUserChatVendors = (search: string) => {
    return useQuery({
        queryKey: ['chat-vendors', search],
        queryFn: () => getChattedVendors(search),
        staleTime: 5 * 60 * 1000,
        enabled: typeof search === 'string',
        refetchOnWindowFocus: false,
        retry: false,
    });
};

//vendor
export const useGetVendorChatCustomers = (search: string) => {
    return useQuery({
        queryKey: ['chat-users', search],
        queryFn: () => getChattedCustomers(search),
        staleTime: 5 * 60 * 1000,
        enabled: typeof search === 'string',
        refetchOnWindowFocus: false,
        retry: false,
    });
};

export const useGetVendorChatMessages = (userId: string, enabled: boolean) => {
    return useQuery({
        queryKey: ['chat-history', userId],
        queryFn: () => getVendorChatMessages(userId),
        staleTime: 5 * 60 * 1000,
        enabled,
        refetchOnWindowFocus: false,
        retry: false,
    });
}

export const useGetVendorUnreadChats = (enabled: boolean) => {
    return useQuery({
        queryKey: ['unread-chats'],
        queryFn: getVendorUnreadChats,
        staleTime: 60 * 1000,
        enabled,
        refetchOnWindowFocus: true,
        retry: false,
    });
}

//admin
export const useGetChatVendors = (search?: string) => {
    return useQuery({
        queryKey: ['chat-vendors'],
        queryFn: () => getChatVendors(search)
    })
}

export const useGetAdminChatMessages = (vendorId: string, enabled: boolean) => {
    return useQuery({
        queryKey: ['chat-history'],
        queryFn: () => getAdminChatMessages(vendorId),
        staleTime: 5 * 60 * 1000,
        enabled,
        refetchOnWindowFocus: false,
        retry: false,
    });
}

export const useGetAdminUnreadChats = (enabled: boolean) => {
    return useQuery({
        queryKey: ['unread-chats'],
        queryFn: getAdminUnreadMsg,
        staleTime: 60 * 1000,
        enabled,
        refetchOnWindowFocus: true,
        retry: false,
    });
}