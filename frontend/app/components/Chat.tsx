import React, { useState, useEffect } from 'react';
import { useMessageStore } from '../context/store';
import { messageService } from '../services';
import { Button, Input } from './UI';

interface ChatProps {
  sectionId: string;
}

export const Chat: React.FC<ChatProps> = ({ sectionId }) => {
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { messages, addMessage } = useMessageStore();

  useEffect(() => {
    fetchMessages();
  }, [sectionId]);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const data = await messageService.getSectionMessages(sectionId);
      // setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await messageService.sendMessage(newMessage, sectionId);
      setNewMessage('');
      fetchMessages();
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        {loading ? (
          <div className="text-center text-gray-500">Loading messages...</div>
        ) : messages.length === 0 ? (
          <div className="text-center text-gray-500">No messages yet</div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-3 rounded-lg ${
                msg.isEmergency
                  ? 'bg-red-100 border-l-4 border-red-500'
                  : 'bg-gray-100'
              }`}
            >
              <div className="flex justify-between">
                <span className="font-semibold">
                  {msg.sender.firstName} {msg.sender.lastName}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-sm mt-1">{msg.content}</p>
              {msg.isEmergency && (
                <span className="text-xs font-bold text-red-600 mt-1 inline-block">
                  🚨 EMERGENCY DETECTED
                </span>
              )}
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSendMessage} className="flex gap-2">
        <Input
          placeholder="Type your message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" variant="primary">
          Send
        </Button>
      </form>
    </div>
  );
};
