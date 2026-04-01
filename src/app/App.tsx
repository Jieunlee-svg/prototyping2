import { useState, useEffect, useRef } from 'react';
import Frame1000007745 from '../imports/Frame1000007745';
import { QRCodeModal } from './components/QRCodeModal';

type QRType = 'hospital' | 'event' | null;

export default function App() {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [qrType, setQrType] = useState<QRType>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleQRButtonClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const qrButton = target.closest('[data-name="Button QR"]') as HTMLElement;
      if (qrButton) {
        e.stopPropagation();
        const rect = qrButton.getBoundingClientRect();
        setDropdownPosition({
          top: rect.bottom + 5,
          left: rect.left,
        });
        setShowDropdown(true);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        const qrButton = (e.target as HTMLElement).closest('[data-name="Button QR"]');
        if (!qrButton) {
          setShowDropdown(false);
        }
      }
    };

    document.addEventListener('click', handleQRButtonClick);
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleQRButtonClick);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const handleSelectType = (type: QRType) => {
    setQrType(type);
    setShowDropdown(false);
    setIsQRModalOpen(true);
  };

  return (
    <div className="size-full">
      <Frame1000007745 />

      {showDropdown && (
        <div
          ref={dropdownRef}
          className="fixed z-50 bg-white rounded-lg shadow-lg border border-[#e8e8e8] py-2 min-w-[200px]"
          style={{
            top: `${dropdownPosition.top}px`,
            left: `${dropdownPosition.left}px`,
          }}
        >
          <button
            onClick={() => handleSelectType('hospital')}
            className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors font-['Noto_Sans_KR:Medium',sans-serif] text-[#505968] text-[14px]"
          >
            일만사 초대
          </button>
          <div className="h-px bg-[#efefef] mx-2" />
          <button
            onClick={() => handleSelectType('event')}
            className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors font-['Noto_Sans_KR:Medium',sans-serif] text-[#505968] text-[14px]"
          >
            일만사 판촉물 이벤트
          </button>
        </div>
      )}

      <QRCodeModal
        open={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        hospitalName="웰체크 외과"
        qrType={qrType}
      />
    </div>
  );
}