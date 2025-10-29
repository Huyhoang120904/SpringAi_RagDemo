import { useState, useEffect } from "react";
import { documentAPI } from "../services/api";

function DocumentUploader() {
  const [files, setFiles] = useState([]);
  const [metadata, setMetadata] = useState({ category: "flight-info" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [uploadHistory, setUploadHistory] = useState([]);
  const [supportedFormats, setSupportedFormats] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setError("");
  };

  const handleMetadataChange = (key, value) => {
    setMetadata((prev) => ({ ...prev, [key]: value }));
  };

  const handleSingleUpload = async () => {
    if (files.length === 0) {
      setError("Please select a file to upload");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await documentAPI.ingestDocument(files[0], metadata);

      setSuccess(
        `✅ Successfully uploaded: ${response.data.filename} (${response.data.chunksCreated} chunks created)`
      );

      setUploadHistory((prev) => [
        {
          filename: response.data.filename,
          chunks: response.data.chunksCreated,
          timestamp: new Date().toLocaleString(),
        },
        ...prev,
      ]);

      setFiles([]);
      setTimeout(() => setSuccess(""), 5000);
    } catch (err) {
      setError("❌ Failed to upload document: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBatchUpload = async () => {
    if (files.length === 0) {
      setError("Please select files to upload");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await documentAPI.ingestBatch(files, metadata);

      setSuccess(
        `✅ Batch upload completed: ${response.data.successCount}/${response.data.totalFiles} files uploaded (${response.data.totalChunksCreated} chunks)`
      );

      setUploadHistory((prev) => [
        {
          filename: `Batch: ${response.data.totalFiles} files`,
          chunks: response.data.totalChunksCreated,
          timestamp: new Date().toLocaleString(),
        },
        ...prev,
      ]);

      setFiles([]);
      setTimeout(() => setSuccess(""), 5000);
    } catch (err) {
      setError("❌ Failed to upload documents: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadSupportedFormats = async () => {
    try {
      const response = await documentAPI.getSupportedFormats();
      setSupportedFormats(response.data.supportedFormats);
    } catch (err) {
      console.error("Failed to load supported formats:", err);
    }
  };

  useEffect(() => {
    loadSupportedFormats();
  }, []);

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-8 shadow-2xl text-white">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-4xl font-bold mb-2 flex items-center space-x-3">
              <span>📚</span>
              <span>Document Ingestion</span>
            </h2>
            <p className="text-green-100 text-lg">
              Upload documents to enhance the AI assistant's knowledge base
            </p>
          </div>
          <div className="text-center bg-white/20 backdrop-blur-sm rounded-xl px-8 py-4">
            <div className="text-5xl font-bold">{uploadHistory.length}</div>
            <div className="text-green-100 text-sm mt-1">Files Uploaded</div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {error && (
        <div className="p-5 bg-red-50 border-l-4 border-red-500 rounded-xl shadow-lg animate-slideIn">
          <p className="text-red-700 font-semibold text-lg">{error}</p>
        </div>
      )}

      {success && (
        <div className="p-5 bg-green-50 border-l-4 border-green-500 rounded-xl shadow-lg animate-slideIn">
          <p className="text-green-700 font-semibold text-lg">{success}</p>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-auto">
        {/* Upload Section */}
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-green-200 p-8 space-y-6 h-fit">
          <h3 className="text-2xl font-bold text-gray-800 flex items-center space-x-2">
            <span className="text-3xl">📤</span>
            <span>Upload Documents</span>
          </h3>

          {/* File Input */}
          <div className="space-y-3">
            <label className="block text-base font-bold text-gray-700 uppercase tracking-wide">
              Select Files
            </label>
            <div className="relative">
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                accept=".pdf,.txt,.md,.doc,.docx"
                className="block w-full text-base text-gray-700 file:mr-4 file:py-4 file:px-8 file:rounded-xl file:border-0 file:text-base file:font-bold file:bg-gradient-to-r file:from-green-500 file:to-emerald-500 file:text-white hover:file:from-green-600 hover:file:to-emerald-600 cursor-pointer border-2 border-dashed border-green-300 rounded-xl p-6 hover:border-green-400 transition-all duration-200 bg-green-50"
              />
            </div>
            <p className="text-sm text-gray-500 flex items-center space-x-1">
              <span>📎</span>
              <span>Supported: PDF, TXT, MD, DOC, DOCX</span>
            </p>
          </div>

          {/* Selected Files */}
          {files.length > 0 && (
            <div className="bg-green-50 border-2 border-green-200 p-5 rounded-xl animate-fadeIn">
              <p className="text-base font-bold text-green-800 mb-3">
                📁 Selected Files ({files.length}):
              </p>
              <ul className="space-y-2 max-h-48 overflow-y-auto">
                {files.map((file, index) => (
                  <li
                    key={index}
                    className="text-base text-green-700 bg-white px-5 py-3 rounded-lg flex items-center justify-between shadow-sm"
                  >
                    <span className="font-semibold truncate">
                      📄 {file.name}
                    </span>
                    <span className="text-sm text-gray-500 ml-2 font-medium">
                      {(file.size / 1024).toFixed(2)} KB
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Category */}
          <div className="space-y-3">
            <label className="block text-base font-bold text-gray-700 uppercase tracking-wide">
              Category
            </label>
            <select
              value={metadata.category}
              onChange={(e) => handleMetadataChange("category", e.target.value)}
              className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-green-500/50 focus:border-green-500 focus:outline-none transition-all duration-200 hover:border-gray-400 bg-white"
            >
              <option value="flight-info">✈️ Flight Information</option>
              <option value="booking-policies">📋 Booking Policies</option>
              <option value="destinations">🌍 Destinations</option>
              <option value="general">📌 General</option>
            </select>
          </div>

          {/* Upload Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleSingleUpload}
              disabled={loading || files.length === 0}
              className="flex-1 px-6 py-5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {loading ? "⏳ Uploading..." : "📤 Upload Single"}
            </button>
            <button
              onClick={handleBatchUpload}
              disabled={loading || files.length === 0}
              className="flex-1 px-6 py-5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {loading ? "⏳ Uploading..." : `📦 Batch (${files.length})`}
            </button>
          </div>
        </div>

        {/* Upload History & Info */}
        <div className="space-y-6">
          {/* Upload History */}
          {uploadHistory.length > 0 && (
            <div className="bg-white rounded-2xl shadow-2xl border-2 border-gray-200 p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <span className="text-3xl">📊</span>
                <span>Upload History</span>
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {uploadHistory.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 hover:shadow-lg transition-shadow duration-200 animate-fadeIn"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <div className="flex-1">
                      <p className="text-base font-bold text-gray-800">
                        📄 {item.filename}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        🕒 {item.timestamp}
                      </p>
                    </div>
                    <div className="px-5 py-3 bg-green-100 rounded-full">
                      <span className="text-base font-bold text-green-700">
                        {item.chunks} chunks
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Info Panel */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-200 shadow-xl p-8">
            <h3 className="text-2xl font-bold text-blue-800 mb-5 flex items-center space-x-2">
              <span className="text-3xl">💡</span>
              <span>How It Works</span>
            </h3>
            <ul className="text-base text-blue-700 space-y-4">
              <li className="flex items-start space-x-3">
                <span className="text-2xl">1️⃣</span>
                <span className="font-medium">
                  Documents are processed and split into smaller chunks
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-2xl">2️⃣</span>
                <span className="font-medium">
                  Each chunk is embedded using OpenAI's model
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-2xl">3️⃣</span>
                <span className="font-medium">
                  Stored in Qdrant vector database for fast retrieval
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-2xl">4️⃣</span>
                <span className="font-medium">
                  AI uses documents to provide contextual answers
                </span>
              </li>
            </ul>
          </div>

          {/* Supported Formats */}
          {supportedFormats.length > 0 && (
            <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <span className="text-2xl">📋</span>
                <span>Supported Formats</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {supportedFormats.map((format, index) => (
                  <span
                    key={index}
                    className="px-5 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-full text-sm font-bold border-2 border-gray-300"
                  >
                    {format}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DocumentUploader;
