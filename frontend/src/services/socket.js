import io from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

export const createSocket = () => {
  return io(SOCKET_URL);
};

export const joinExpertRoom = (socket, expertId) => {
  if (socket) {
    socket.emit('joinExpert', expertId);
  }
};

export const leaveExpertRoom = (socket, expertId) => {
  if (socket) {
    socket.emit('leaveExpert', expertId);
  }
};

export const subscribeToSlotBooked = (socket, callback) => {
  if (socket) {
    socket.on('slotBooked', callback);
  }
};
