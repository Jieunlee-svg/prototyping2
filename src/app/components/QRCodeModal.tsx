import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';

interface Doctor {
  id: string;
  name: string;
  email: string;
  specialty: string;
  isRepresentative?: boolean;
}

interface QRCodeModalProps {
  open: boolean;
  onClose: () => void;
  hospitalName: string;
  qrType: 'hospital' | 'event' | null;
}

const mockDoctors: Doctor[] = [
  { id: '1', name: '홍길동', email: 'hong@hospital.com', specialty: '내과', isRepresentative: true },
  { id: '2', name: '유관순', email: 'yoo@hospital.com', specialty: '외과' },
  { id: '3', name: '안정환', email: 'ahn@hospital.com', specialty: '정형외과' },
];

export function QRCodeModal({ open, onClose, hospitalName, qrType }: QRCodeModalProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const handleDownloadQR = (doctor: Doctor) => {
    const canvas = document.getElementById(`qr-${doctor.id}`) as HTMLElement;
    const svg = canvas?.querySelector('svg');

    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);

      const downloadLink = document.createElement('a');
      downloadLink.href = svgUrl;
      downloadLink.download = `QR_${doctor.name}_${hospitalName}.svg`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(svgUrl);
    }
  };

  const getQRData = (doctor: Doctor) => {
    return JSON.stringify({
      type: qrType,
      hospitalName,
      doctorId: doctor.id,
      doctorName: doctor.name,
      email: doctor.email,
      specialty: doctor.specialty,
    });
  };

  const getTitle = () => {
    if (qrType === 'hospital') return '일만사 초대 QR 생성';
    if (qrType === 'event') return '일만사 판촉물 이벤트 QR 생성';
    return 'QR 코드 생성';
  };

  const getDescription = () => {
    if (qrType === 'hospital') {
      return '병원 연결 - 동의서 - 문진표 작성이 가능한 QR입니다. 스캔 후 동의서에 전자 서명 진행을 안내해 주세요.';
    }
    if (qrType === 'event') {
      return '병원 연결 및 케어플랜 수립 완료 환자 전용입니다. 스캔 시 일만사 판촉물 이벤트 페이지로 연결됩니다.';
    }
    return 'QR 코드를 생성할 의사를 선택하세요.';
  };

  const getQRText = (doctorName: string) => {
    if (qrType === 'hospital') {
      return {
        line1: `${hospitalName}의 ${doctorName} 의사`,
        line2: '선생님과 연결할 수 있는 QR 코드입니다.',
      };
    }
    if (qrType === 'event') {
      return {
        line1: `${hospitalName}의 ${doctorName} 의사`,
        line2: '이벤트 참여용 QR 코드입니다.',
      };
    }
    return {
      line1: `${hospitalName}의 ${doctorName} 의사`,
      line2: 'QR 코드입니다.',
    };
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-['Noto_Sans_KR:Bold',sans-serif] font-bold text-[#09081d]">
            {getTitle()}
          </DialogTitle>
          <DialogDescription className="text-[#505968] text-sm">
            {getDescription()}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6">

          <div className="grid grid-cols-1 gap-4">
            {mockDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="border border-[#e8e8e8] rounded-lg p-4 hover:border-[#3e71f0] transition-colors cursor-pointer"
                onClick={() => setSelectedDoctor(doctor.id === selectedDoctor?.id ? null : doctor)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-[#09081d] text-lg">{doctor.name}</h3>
                    <div className="mt-2">
                      {doctor.isRepresentative ? (
                        <div className="bg-[#fff4f5] inline-flex items-center justify-center px-[10px] py-[5.5px] rounded-[999px]">
                          <span className="font-['Noto_Sans_KR:Medium',sans-serif] font-medium text-[#ee4951] text-[12px] tracking-[-0.3px] whitespace-nowrap leading-[normal]">
                            대표 의사
                          </span>
                        </div>
                      ) : (
                        <div className="bg-[#e3f2fd] inline-flex items-center justify-center px-[10px] py-[5.5px] rounded-[999px]">
                          <span className="font-['Noto_Sans_KR:Medium',sans-serif] font-medium text-[#2196f3] text-[12px] tracking-[-0.3px] whitespace-nowrap leading-[normal]">
                            의사
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {selectedDoctor?.id === doctor.id && (
                  <div className="mt-4 pt-4 border-t border-[#efefef]">
                    <div className="flex flex-col items-center">
                      <div id={`qr-${doctor.id}`} className="bg-white p-4 rounded-lg">
                        <QRCodeSVG
                          value={getQRData(doctor)}
                          size={200}
                          level="H"
                          includeMargin={true}
                        />
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          const qrContainer = document.getElementById(`qr-${doctor.id}`) as HTMLElement;
                          const svg = qrContainer?.querySelector('svg');

                          if (svg) {
                            const svgData = new XMLSerializer().serializeToString(svg);
                            const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
                            const url = URL.createObjectURL(svgBlob);

                            const img = new Image();
                            img.onload = () => {
                              const padding = 40;
                              const textHeight = 120;
                              const canvas = document.createElement('canvas');
                              canvas.width = img.width + (padding * 2);
                              canvas.height = img.height + textHeight + (padding * 2);
                              const ctx = canvas.getContext('2d');

                              if (ctx) {
                                // 배경 흰색
                                ctx.fillStyle = 'white';
                                ctx.fillRect(0, 0, canvas.width, canvas.height);

                                // QR 코드 그리기
                                ctx.drawImage(img, padding, padding + textHeight);

                                // 텍스트 추가
                                ctx.fillStyle = '#09081d';
                                ctx.font = 'bold 24px "Noto Sans KR", sans-serif';
                                ctx.textAlign = 'center';

                                const qrText = getQRText(doctor.name);
                                const text = qrText.line1;
                                const text2 = qrText.line2;

                                ctx.fillText(text, canvas.width / 2, padding + 35);
                                ctx.fillText(text2, canvas.width / 2, padding + 70);

                                canvas.toBlob((blob) => {
                                  if (blob) {
                                    const pngUrl = URL.createObjectURL(blob);
                                    const downloadLink = document.createElement('a');
                                    downloadLink.href = pngUrl;
                                    downloadLink.download = `QR_${doctor.name}_${hospitalName}.png`;
                                    document.body.appendChild(downloadLink);
                                    downloadLink.click();
                                    document.body.removeChild(downloadLink);
                                    URL.revokeObjectURL(pngUrl);
                                  }
                                }, 'image/png');
                              }
                              URL.revokeObjectURL(url);
                            };
                            img.src = url;
                          }
                        }}
                        className="mt-4 bg-[#3e71f0] text-white px-6 py-2 rounded-md font-bold hover:bg-[#2d5dd0] transition-colors"
                      >
                        이미지로 저장
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="bg-white border border-[#bdc1c7] text-[#505968] px-6 py-2 rounded-md font-bold hover:bg-gray-50 transition-colors"
          >
            닫기
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
