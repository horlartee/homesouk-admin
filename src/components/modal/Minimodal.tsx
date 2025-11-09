import { Modal } from "antd";
import { CloseCircle } from "iconsax-react";

interface AppModalProps {
  visible: boolean;
  children: React.ReactNode;
  onCanel: () => void;
  closable: boolean;
  closeIcon?: React.ReactNode;
}

const MiniModal = ({ visible, children, onCanel, closable }: AppModalProps) => {
  return (
    <Modal
      onCancel={onCanel}
      footer={null}
      closable={closable}
      centered
      title={null}
      visible={visible}
      maskClosable={false}
      width={598}
      closeIcon={
        <CloseCircle size="24" color="#000" variant="Bold" cursor="pointer" />
      }
    >
      <div className="appmodal__container">{children}</div>
    </Modal>
  );
};

export default MiniModal;
