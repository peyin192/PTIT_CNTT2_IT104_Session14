import React from 'react';

interface Props {
  taskName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

let ConfirmModal: React.FC<Props> = ({ taskName, onCancel, onConfirm }) => {
  return (
    <div className="modal-backdrop" style={modalBackdrop}>
      <div className="modal" style={modalStyle}>
        <h4>Xác nhận</h4>
        <p>Bạn có xác nhận xóa công việc <b>{taskName}</b> không?</p>
        <button onClick={onCancel}>Hủy</button>
        <button onClick={onConfirm} style={{ marginLeft: 10 }}>Đồng ý</button>
      </div>
    </div>
  );
};

let modalBackdrop: React.CSSProperties = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.4)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
};

let modalStyle: React.CSSProperties = {
  backgroundColor: '#fff',
  padding: 20,
  borderRadius: 8,
  minWidth: 300,
  boxShadow: '0 0 10px rgba(0,0,0,0.2)'
};

export default ConfirmModal;
