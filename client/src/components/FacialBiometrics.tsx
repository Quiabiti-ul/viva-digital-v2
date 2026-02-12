import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, CheckCircle, AlertCircle } from "lucide-react";

interface FacialBiometricsProps {
  onSuccess?: (faceData: string) => void;
  onError?: (error: string) => void;
  mode?: "register" | "authenticate";
}

export default function FacialBiometrics({
  onSuccess,
  onError,
  mode = "register",
}: FacialBiometricsProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "capturing" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (isCapturing) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => stopCamera();
  }, [isCapturing]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setStatus("capturing");
      setMessage("Câmera ativada. Posicione seu rosto no centro.");
    } catch (error) {
      setStatus("error");
      setMessage("Não foi possível acessar a câmera. Verifique as permissões.");
      onError?.("Erro ao acessar câmera");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((track) => track.stop());
    }
  };

  const captureFace = () => {
    if (canvasRef.current && videoRef.current) {
      const context = canvasRef.current.getContext("2d");
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const imageData = canvasRef.current.toDataURL("image/jpeg");
        setCapturedImage(imageData);
        setIsCapturing(false);
        setStatus("success");
        setMessage("Rosto capturado com sucesso!");
        
        // Simular processamento de biometria
        setTimeout(() => {
          onSuccess?.(imageData);
        }, 1000);
      }
    }
  };

  const retakeFace = () => {
    setCapturedImage(null);
    setStatus("idle");
    setMessage("");
    setIsCapturing(true);
  };

  return (
    <Card className="p-6 max-w-md mx-auto">
      <div className="text-center mb-6">
        <Camera className="w-12 h-12 text-blue-600 mx-auto mb-2" />
        <h2 className="text-xl font-bold text-gray-900">
          {mode === "register" ? "Registrar Rosto" : "Autenticar com Rosto"}
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {mode === "register"
            ? "Capture uma foto clara do seu rosto para registrar"
            : "Capture uma foto para autenticar"}
        </p>
      </div>

      {/* Video Feed */}
      {isCapturing && (
        <div className="relative mb-4 rounded-lg overflow-hidden bg-black">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 border-4 border-blue-500 rounded-lg pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-40 border-4 border-green-500 rounded-lg opacity-50" />
          </div>
        </div>
      )}

      {/* Captured Image */}
      {capturedImage && (
        <div className="mb-4 rounded-lg overflow-hidden">
          <img
            src={capturedImage}
            alt="Rosto capturado"
            className="w-full h-64 object-cover"
          />
        </div>
      )}

      {/* Canvas (hidden) */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Status Message */}
      {message && (
        <div
          className={`mb-4 p-3 rounded-lg flex items-start gap-2 text-sm ${
            status === "success"
              ? "bg-green-50 text-green-700 border border-green-200"
              : status === "error"
              ? "bg-red-50 text-red-700 border border-red-200"
              : "bg-blue-50 text-blue-700 border border-blue-200"
          }`}
        >
          {status === "success" ? (
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
          ) : status === "error" ? (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <Camera className="w-5 h-5 flex-shrink-0" />
          )}
          <span>{message}</span>
        </div>
      )}

      {/* Buttons */}
      <div className="space-y-2">
        {!isCapturing && !capturedImage && (
          <Button
            onClick={() => setIsCapturing(true)}
            className="w-full"
          >
            <Camera className="w-4 h-4 mr-2" />
            Ativar Câmera
          </Button>
        )}

        {isCapturing && (
          <>
            <Button
              onClick={captureFace}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              Capturar Foto
            </Button>
            <Button
              onClick={() => setIsCapturing(false)}
              variant="outline"
              className="w-full"
            >
              Cancelar
            </Button>
          </>
        )}

        {capturedImage && (
          <>
            <Button
              onClick={retakeFace}
              variant="outline"
              className="w-full"
            >
              Tentar Novamente
            </Button>
          </>
        )}
      </div>

      {/* Privacy Notice */}
      <div className="mt-6 p-3 bg-gray-50 rounded text-xs text-gray-600">
        <p className="font-semibold mb-1">🔒 Sua privacidade é importante</p>
        <p>
          Suas imagens faciais são processadas localmente e nunca são armazenadas
          sem consentimento.
        </p>
      </div>
    </Card>
  );
}
