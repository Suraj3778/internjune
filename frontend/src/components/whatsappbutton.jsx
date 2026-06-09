import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918303871172"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] bg-green-500 w-16 h-16 rounded-full flex items-center justify-center"
    >
      <FaWhatsapp size={35} color="white" />
    </a>
  );
}

export default WhatsAppButton;