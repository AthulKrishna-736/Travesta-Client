import { RootState } from "@/store/store";
import { connectChatSocket } from "@/utils/socket";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const SocketProvider = () => {
    const isAuthenticated = Boolean(useSelector((state: RootState) => state.user.user));

    useEffect(() => {
        if (isAuthenticated) {
            connectChatSocket();
        }

        return () => { };
    }, [isAuthenticated])

    return null
}

export default SocketProvider;