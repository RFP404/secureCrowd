import io, { Socket } from 'socket.io-client';

let socket: Socket | null = null;

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5001';

export const initSocket = () => {
  if (socket) return socket;

  socket = io(SOCKET_URL, {
    transports: ['websocket'],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: 10,
  });

  socket.on('connect', () => {
    console.log('Socket connected:', socket?.id);
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected');
  });

  return socket;
};

export const getSocket = () => socket;

export const joinSection = (sectionId: string) => {
  const socket = getSocket();
  if (socket) {
    socket.emit('join_section', sectionId);
  }
};

export const sendMessage = (sectionId: string, message: string) => {
  const socket = getSocket();
  if (socket) {
    socket.emit('send_message', {
      sectionId,
      message,
      timestamp: new Date().toISOString(),
    });
  }
};

export const sendAlert = (alertData: any) => {
  const socket = getSocket();
  if (socket) {
    socket.emit('send_alert', alertData);
  }
};

export const onReceiveMessage = (callback: (data: any) => void) => {
  const socket = getSocket();
  if (socket) {
    socket.on('receive_message', callback);
  }
};

export const onReceiveAlert = (callback: (data: any) => void) => {
  const socket = getSocket();
  if (socket) {
    socket.on('receive_alert', callback);
  }
};

export const closeSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
