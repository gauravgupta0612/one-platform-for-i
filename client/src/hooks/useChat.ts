import { useState } from "react";
import { chatAPI } from "../utils/api";
import { ChatState, Message } from "../types";

export const useChat = () => {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
  });

  const sendMessage = async (
    message: string,
    config: any
  ) => {
    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const response = await chatAPI.sendMessage(message, config, state.messages);

      const assistantMessage: Message = {
        role: "assistant",
        content: response.data.response,
        timestamp: new Date(),
      };

      const userMessage: Message = {
        role: "user",
        content: message,
        timestamp: new Date(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, userMessage, assistantMessage],
        isLoading: false,
      }));
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        error: error.response?.data?.error || "Failed to send message",
        isLoading: false,
      }));
    }
  };

  const clearMessages = () => {
    setState({ messages: [], isLoading: false, error: null });
  };

  return { ...state, sendMessage, clearMessages };
};
