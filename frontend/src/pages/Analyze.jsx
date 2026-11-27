
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Upload,
  Image as ImageIcon,
  BrainCircuit,
  Activity,
  ShieldCheck,
  LoaderCircle,
  AlertCircle,
  Microscope,
  Sparkles
} from 'lucide-react'

const API = 'http://127.0.0.1:5000'

const classNames = {
  akiec: 'Actinic keratoses',
  bcc: 'Basal cell carcinoma',
  bkl: 'Benign keratosis-like lesions',
  df: 'Dermatofibroma',
  mel: 'Melanoma',
  nv: 'Melanocytic nevi',
  vasc: 'Vascular lesions'
}

function Analyze() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [result, setResult] = useState(null)
  const [gradcam, setGradcam] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
      if (gradcam) URL.revokeObjectURL(gradcam)
    }
  }, [preview, gradcam])

  const handleFile = (selectedFile) => {
    if (!selectedFile) return

    if (!['image/jpeg', 'image/png'].includes(selectedFile.type)) {
      setError('Please select a JPG, JPEG or PNG image.')
      return
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('Image size must be less than 10 MB.')
      return
    }

    if (preview) URL.revokeObjectURL(preview)
    if (gradcam) URL.revokeObjectURL(gradcam)

    setFile(selectedFile)
    setPreview(URL.createObjectURL(selectedFile))
    setResult(null)
    setGradcam('')
    setError('')
  }

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please upload a skin image first.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)
    setGradcam('')

    try {
      const predictionData = new FormData()
      predictionData.append('image', file)

      const predictionResponse = await fetch(`${API}/api/predict`, {
        method: 'POST',
        body: predictionData
      })

      const predictionJson = await predictionResponse.json()

      if (!predictionResponse.ok) {
        throw new Error(predictionJson.error || 'Prediction failed.')
      }

      setResult(predictionJson.result)

      const gradcamData = new FormData()
      gradcamData.append('image', file)

      const gradcamResponse = await fetch(`${API}/api/gradcam`, {
        method: 'POST',
        body: gradcamData
      })

      if (!gradcamResponse.ok) {
        const errorData = await gradcamResponse.json()
        throw new Error(errorData.error || 'Grad-CAM generation failed.')
      }

      const imageBlob = await gradcamResponse.blob()
      setGradcam(URL.createObjectURL(imageBlob))

    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const resetAnalysis = () => {
    if (preview) URL.revokeObjectURL(preview)
    if (gradcam) URL.revokeObjectURL(gradcam)

    setFile(null)
    setPreview('')
    setResult(null)
    setGradcam('')
    setError('')
  }

  return (
    <div className="min-h-screen bg-[#F7F7EF] text-[#202923]">

      <header className="sticky top-0 z-30 border-b border-[#e4e8dc] bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link to="/dashboard" className="flex items-center gap-2 font-bold text-xl">
            <div className="rounded-xl bg-[#e6eee3] p-2 text-[#55785c]">
              <ShieldCheck size={23} />
            </div>
            CureAI
          </Link>

          <Link to="/dashboard" className="flex items-center gap-2 text-sm font-medium text-[#607064] hover:text-[#345b40]">
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">

        <div className="mb-9">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#779078]">
            AI-powered skin screening
          </p>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Skin Image Analysis
          </h1>

          <p className="mt-3 max-w-2xl text-[#748078]">
            Upload a skin lesion image to receive an AI-generated classification
            and visual explanation using Grad-CAM.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">

          <section className="rounded-3xl border border-[#e4e8dc] bg-white p-6 shadow-sm md:p-8">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#eaf1e8] p-3 text-[#5b805f]">
                <Upload size={22} />
              </div>

              <div>
                <h2 className="font-bold text-lg">Upload Skin Image</h2>
                <p className="text-sm text-[#8a948b]">JPG, JPEG or PNG · Max 10 MB</p>
              </div>
            </div>

            <label className="flex min-h-[280px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#cbd9c9] bg-[#f8faf6] p-5 text-center transition hover:border-[#78977a]">

              {preview ? (
                <img
                  src={preview}
                  alt="Uploaded skin lesion"
                  className="max-h-[270px] max-w-full rounded-xl object-contain"
                />
              ) : (
                <>
                  <div className="mb-4 rounded-2xl bg-[#e8f0e6] p-5 text-[#64866a]">
                    <ImageIcon size={35} />
                  </div>

                  <p className="font-semibold">Choose a skin image</p>
                  <p className="mt-2 text-sm text-[#8a948b]">
                    Click here to browse your device
                  </p>
                </>
              )}

              <input
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={(e) => handleFile(e.target.files[0])}
              />
            </label>

            {file && (
              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#f4f7f1] p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{file.name}</p>
                  <p className="text-xs text-[#89948a]">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>

                <button
                  onClick={resetAnalysis}
                  className="ml-3 text-sm font-semibold text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#55785c] px-5 py-4 font-semibold text-white transition hover:bg-[#42664a] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" size={20} />
                  Analyzing Image...
                </>
              ) : (
                <>
                  <BrainCircuit size={20} />
                  Analyze with AI
                </>
              )}
            </button>

            {error && (
              <div className="mt-4 flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={19} className="shrink-0" />
                {error}
              </div>
            )}

          </section>

          <section className="rounded-3xl border border-[#e4e8dc] bg-white p-6 shadow-sm md:p-8">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#eaf1e8] p-3 text-[#5b805f]">
                <Activity size={22} />
              </div>

              <div>
                <h2 className="font-bold text-lg">AI Analysis Results</h2>
                <p className="text-sm text-[#8a948b]">Classification report</p>
              </div>
            </div>

            {!result ? (
              <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
                <div className="mb-4 rounded-full bg-[#f0f4ed] p-6 text-[#8ba18b]">
                  <Microscope size={38} />
                </div>

                <p className="font-semibold text-[#536356]">
                  No analysis available
                </p>

                <p className="mt-2 max-w-xs text-sm text-[#929b92]">
                  Upload an image and click Analyze with AI to see the results.
                </p>
              </div>
            ) : (
              <div className="space-y-6">

                <div className="rounded-2xl bg-[#eff5ed] p-5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#66806a]">
                    <Sparkles size={17} />
                    Predicted Classification
                  </div>

                  <h3 className="text-2xl font-bold text-[#345b40]">
                    {classNames[result.predicted_class] || result.predicted_class}
                  </h3>

                  <p className="mt-2 text-sm text-[#728274]">
                    Model confidence: {Number(result.confidence).toFixed(2)}%
                  </p>
                </div>

                <div>
                  <h3 className="mb-4 font-bold">Class Probability Scores</h3>

                  <div className="space-y-4">
                    {Object.entries(result.probabilities).map(([key, value]) => (
                      <div key={key}>
                        <div className="mb-1 flex justify-between gap-3 text-sm">
                          <span className="font-medium">
                            {classNames[key] || key}
                          </span>
                          <span className="font-semibold tabular-nums">
                            {Number(value).toFixed(2)}%
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-[#edf0e9]">
                          <div
                            className="h-full rounded-full bg-[#78977a] transition-all duration-700"
                            style={{
                              width: `${Math.max(0, Math.min(100, Number(value)))}%`
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </section>

        </div>

        {result && (
          <section className="mt-8 rounded-3xl border border-[#e4e8dc] bg-white p-6 shadow-sm md:p-8">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#fff0df] p-3 text-[#b67b39]">
                <BrainCircuit size={23} />
              </div>

              <div>
                <h2 className="text-xl font-bold">Grad-CAM Visualization</h2>
                <p className="text-sm text-[#8a948b]">
                  Visual explanation of the model's attention
                </p>
              </div>
            </div>

            {gradcam ? (
              <div className="grid gap-6 md:grid-cols-2">

                <div>
                  <p className="mb-3 font-semibold">Original Image</p>
                  <img
                    src={preview}
                    alt="Original uploaded skin image"
                    className="w-full rounded-2xl border border-[#e5e9df] object-contain"
                  />
                </div>

                <div>
                  <p className="mb-3 font-semibold">Grad-CAM Heatmap Overlay</p>
                  <img
                    src={gradcam}
                    alt="Grad-CAM heatmap overlay"
                    className="w-full rounded-2xl border border-[#e5e9df] object-contain"
                  />
                </div>

              </div>
            ) : (
              <div className="rounded-2xl bg-[#f8faf6] p-6 text-center text-sm text-[#788578]">
                Grad-CAM visualization is not available.
              </div>
            )}

            <p className="mt-4 text-sm text-[#8a948b]">
              The heatmap highlights image regions that influenced the model's
              prediction. It is an explanatory visualization, not a clinical finding.
            </p>

          </section>
        )}

        <div className="mt-8 flex gap-3 rounded-2xl border border-[#eadfc7] bg-[#fffaf0] p-5 text-sm text-[#786b51]">
          <ShieldCheck size={22} className="shrink-0" />

          <p>
            <strong>Medical Disclaimer:</strong> CureAI is an educational research
            prototype. Its AI predictions and Grad-CAM visualizations are not
            medical diagnoses. They should not replace professional evaluation
            by a qualified dermatologist.
          </p>
        </div>

      </main>
    </div>
  )
}

export default Analyze
