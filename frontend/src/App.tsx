import {
	AlertCircle,
	CheckCircle,
	Cpu,
	FileText,
	ListTree,
	Loader2,
} from "lucide-react";
import { useState } from "react";

interface ExtractionResult {
	iban?: string;
	amount?: string;
	date?: string;
	vendor?: string;
}

function App() {
	const [status, setStatus] = useState<
		"idle" | "analyzing" | "success" | "error"
	>("idle");
	const [result, setResult] = useState<ExtractionResult | null>(null);
	const [error, setError] = useState<string | null>(null);

	const handleUpload = async (file: File) => {
		setStatus("analyzing");
		setError(null);

		const formData = new FormData();
		formData.append("file", file);

		try {
			const response = await fetch(
				"http://localhost:8080/api/documents/upload",
				{
					method: "POST",
					body: formData,
				},
			);

			if (!response.ok) throw new Error("Analyse fehlgeschlagen");

			const data = await response.json();
			setResult(data);
			setStatus("success");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unbekannter Fehler");
			setStatus("error");
		}
	};

	const triggerFileInput = () => {
		const input = document.createElement("input");
		input.type = "file";
		input.accept = "application/pdf";
		input.onchange = (e) => {
			const file = (e.target as HTMLInputElement).files?.[0];
			if (file) handleUpload(file);
		};
		input.click();
	};

	return (
		<div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
			<header className="mx-auto max-w-6xl mb-12 flex items-center justify-between">
				<div>
					<h1 className="text-4xl font-extrabold tracking-tight text-indigo-600">
						DocuSmart AI
					</h1>
					<p className="text-slate-500 font-medium">
						Smart Process Automation Pipeline
					</p>
				</div>
			</header>

			<main className="mx-auto max-w-6xl grid grid-cols-1 gap-8 lg:grid-cols-5">
				<section className="lg:col-span-2 space-y-6">
					<div
						className={`group relative rounded-3xl border-2 border-dashed p-10 text-center transition-all cursor-pointer
                            ${status === "analyzing" ? "border-indigo-300 bg-indigo-50/50 pointer-events-none" : "border-slate-200 bg-white hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/5"}`}
					>
						<div
							className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 
                            ${status === "analyzing" ? "bg-indigo-600 text-white animate-bounce" : "bg-indigo-50 text-indigo-600"}`}
						>
							{status === "analyzing" ? (
								<Loader2 className="animate-spin" size={36} />
							) : (
								<FileText size={36} />
							)}
						</div>
						<h2 className="mb-2 text-2xl font-bold text-slate-800">
							Dokument-Analyse
						</h2>
						<p className="text-slate-500 mb-8 leading-relaxed">
							Laden Sie eine PDF-Rechnung hoch. Die KI extrahiert automatisch
							alle prozessrelevanten Daten.
						</p>
						<button
							type="button"
							onClick={triggerFileInput}
							className="w-full rounded-xl bg-indigo-600 py-4 font-bold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-[0.98] transition-all"
						>
							{status === "analyzing" ? "KI arbeitet..." : "Datei auswählen"}
						</button>
					</div>

					{error && (
						<div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-700 animate-in fade-in slide-in-from-top-2">
							<AlertCircle size={20} />
							<p className="text-sm font-semibold">{error}</p>
						</div>
					)}
				</section>

				<section className="lg:col-span-3 rounded-3xl bg-white p-8 shadow-sm border border-slate-100 flex flex-col h-full">
					<div className="mb-8 flex items-center justify-between border-b border-slate-50 pb-6">
						<div className="flex items-center gap-3">
							<div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
								<Cpu size={24} />
							</div>
							<h2 className="text-2xl font-bold">Extraktions-Ergebnis</h2>
						</div>
						{status === "success" && (
							<span className="flex items-center gap-1.5 text-green-600 font-bold text-sm">
								<CheckCircle size={18} /> Fertig
							</span>
						)}
					</div>

					<div className="flex-1">
						{status === "idle" && (
							<div className="h-full flex flex-col items-center justify-center text-slate-300 py-20">
								<ListTree size={64} strokeWidth={1} />
								<p className="mt-4 font-medium">Noch keine Daten extrahiert</p>
							</div>
						)}

						{status === "analyzing" && (
							<div className="space-y-6">
								{[1, 2, 3].map((i) => (
									<div key={i} className="animate-pulse space-y-3">
										<div className="h-4 bg-slate-100 rounded w-1/4"></div>
										<div className="h-10 bg-slate-50 rounded-xl"></div>
									</div>
								))}
							</div>
						)}

						{status === "success" && result && (
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in zoom-in-95 duration-300">
								{Object.entries(result).map(([key, value]) => (
									<div
										key={key}
										className="p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-hover hover:bg-white hover:border-indigo-200"
									>
										<p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
											{key}
										</p>
										<p className="text-lg font-semibold text-slate-800">
											{value || "---"}
										</p>
									</div>
								))}
							</div>
						)}
					</div>
				</section>
			</main>
		</div>
	);
}

export default App;
