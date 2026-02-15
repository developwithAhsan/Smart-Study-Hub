import { useDocuments, useCreateDocument, useDeleteDocument } from "@/hooks/use-documents";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileText, Plus, Trash2, MessageSquare, Loader2, UploadCloud, Library } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useLocation } from "wouter";
import { format } from "date-fns";
import { useDropzone } from "react-dropzone";

export default function Dashboard() {
  const { data: documents, isLoading } = useDocuments();
  const createDocument = useCreateDocument();
  const deleteDocument = useDeleteDocument();
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [, setLocation] = useLocation();

  if (isLoading) {
    return (
      <Layout>
        <div className="flex h-[80vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Library</h1>
          <p className="text-muted-foreground mt-1">Manage your study materials and textbooks</p>
        </div>
        
        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
              <Plus size={18} />
              Upload PDF
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Upload Study Material</DialogTitle>
              <DialogDescription>
                Upload a PDF textbook or notes to start studying with AI.
              </DialogDescription>
            </DialogHeader>
            <UploadForm onSuccess={() => setIsUploadOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {documents?.length === 0 ? (
        <EmptyState onUpload={() => setIsUploadOpen(true)} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {documents?.map((doc) => (
            <Card key={doc.id} className="group hover:shadow-lg transition-all duration-300 border-border/60 hover:border-primary/50">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary">
                  <FileText size={24} />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-destructive -mr-2 -mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => deleteDocument.mutate(doc.id)}
                  disabled={deleteDocument.isPending}
                >
                  <Trash2 size={16} />
                </Button>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg font-semibold line-clamp-1 mb-1">
                  {doc.title}
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  Added {format(new Date(doc.createdAt || new Date()), "MMM d, yyyy")}
                </p>
              </CardContent>
              <CardFooter className="pt-2">
                <Button 
                  className="w-full gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white border-0"
                  onClick={() => setLocation(`/chat?doc=${doc.id}`)}
                >
                  <MessageSquare size={16} />
                  Chat with PDF
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </Layout>
  );
}

function UploadForm({ onSuccess }: { onSuccess: () => void }) {
  const createDocument = useCreateDocument();
  const [file, setFile] = useState<File | null>(null);

  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", file.name.replace(".pdf", ""));
    
    await createDocument.mutateAsync(formData);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div 
        {...getRootProps()} 
        className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors
          ${isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-slate-50"}
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-2">
          <div className="p-3 bg-slate-100 rounded-full text-slate-500">
            <UploadCloud size={24} />
          </div>
          {file ? (
            <div className="text-sm font-medium text-primary break-all">
              {file.name}
            </div>
          ) : (
            <>
              <p className="text-sm font-medium">Click to upload or drag and drop</p>
              <p className="text-xs text-muted-foreground">PDF files only (max 10MB)</p>
            </>
          )}
        </div>
      </div>

      <DialogFooter>
        <Button type="submit" disabled={!file || createDocument.isPending} className="w-full">
          {createDocument.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            "Upload Document"
          )}
        </Button>
      </DialogFooter>
    </form>
  );
}

function EmptyState({ onUpload }: { onUpload: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center border-2 border-dashed border-border rounded-2xl bg-slate-50/50">
      <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
        <Library size={32} />
      </div>
      <h3 className="text-xl font-bold mb-2">Your library is empty</h3>
      <p className="text-muted-foreground max-w-sm mb-6">
        Upload your textbooks, lecture notes, or research papers to start learning with AI assistance.
      </p>
      <Button onClick={onUpload} className="gap-2">
        <Plus size={18} />
        Upload First PDF
      </Button>
    </div>
  );
}
