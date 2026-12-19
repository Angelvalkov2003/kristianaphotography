"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Photo } from "@/lib/photos";
import { PhotoViewer } from "./PhotoViewer";

type Open = (photos: Photo[], src: string) => void;

const ViewerContext = createContext<Open>(() => {});

export const usePhotoViewer = () => useContext(ViewerContext);

// Един closeup изглед за целия сайт: всяка снимка може да го отвори
// с група кадри, между които да се разлиства.
export function PhotoViewerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ photos: Photo[]; index: number } | null>(null);

  const open = useCallback<Open>((photos, src) => {
    const index = photos.findIndex((p) => p.src === src);
    setState({ photos, index: Math.max(index, 0) });
  }, []);

  const value = useMemo(() => open, [open]);

  return (
    <ViewerContext.Provider value={value}>
      {children}
      {state && (
        <PhotoViewer
          photos={state.photos}
          index={state.index}
          onIndexChange={(index) => setState((s) => (s ? { ...s, index } : s))}
          onOpen={open}
          onClose={() => setState(null)}
        />
      )}
    </ViewerContext.Provider>
  );
}
