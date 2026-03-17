import { useLocation } from "react-router-dom";
import NavBar from "../NavBar";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useRef } from "react";

export default function Certificate() {
  const location = useLocation();
  const certificate = location.state;
  const certificateRef = useRef();

  if (!certificate) return <p>No Certificate Found</p>;

  const downloadCertificate = async () => {
    const canvas = await html2canvas(certificateRef.current);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("landscape", "pt", "a4");
    pdf.addImage(imgData, "PNG", 0, 0, 842, 595);
    pdf.save(`${certificate.certificateId}.pdf`);
  };

  return (
    <div>
      <NavBar />
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <div
          ref={certificateRef}
          className="bg-white shadow-xl p-12 rounded-xl text-center w-[800px]"
        >
          <h1 className="text-4xl font-bold mb-6">
            Course Completion Certificate
          </h1>

          <p className="mb-4">
            This certifies that <br />
            <strong>{certificate.studentName}</strong>
          </p>

          <p className="mb-4">
            has successfully completed <br />
            <strong>{certificate.courseName}</strong>
          </p>

          <p>Certificate ID: {certificate.certificateId}</p>
          <p>Date: {new Date().toDateString()}</p>
          <p className="text-sm break-all">
            Transaction Hash: {certificate.transactionHash}
          </p>
        </div>

        <button
          onClick={downloadCertificate}
          className="mt-6 bg-blue-600 text-white px-6 py-2 rounded"
        >
          Download Certificate
        </button>
      </div>
    </div>
  );
}