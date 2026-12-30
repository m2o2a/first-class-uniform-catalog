import SectionsGrid from "@/components/SectionsGrid";
import { categoryPreviewPhotos } from "@/lib/product-photos";

export default function SectionsPage() {
  return <SectionsGrid previewPhotos={categoryPreviewPhotos(4)} />;
}
