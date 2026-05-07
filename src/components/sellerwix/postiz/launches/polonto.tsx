'use client';

import {
  createContext,
  FC,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import 'polotno/polotno.blueprint.css';
import { createStore } from 'polotno/model/store';
import Workspace from 'polotno/canvas/workspace';
import { PolotnoContainer, SidePanelWrap, WorkspaceWrap } from 'polotno';
import { SidePanel, DEFAULT_SECTIONS, SectionTab } from 'polotno/side-panel';
import { makeCanvaDesignOpenCallbackUrl } from '@/lib/callback-urls';
import { observer } from 'mobx-react-lite';
import Toolbar from 'polotno/toolbar/toolbar';
import ZoomButtons from 'polotno/toolbar/zoom-buttons';
import { Button } from '@/components/ui/button';
import { useFetch } from '@/lib/postiz-helpers/utils/custom.fetch';
import { PictureGeneratorSection } from '@/components/sellerwix/postiz/launches/polonto/polonto.picture.generation';
import { useUser } from '@/components/sellerwix/postiz/layout/user.context';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { useLaunchStore } from '@/components/sellerwix/postiz/new-launch/store';

const store = createStore({
  get key() {
    return process.env.NEXT_PUBLIC_POLOTNO_KEY || '';
  },
  showCredit: false,
});

const CloseContext = createContext({
  close: {} as any,
  setMedia: {} as any,
});

const CanvaPanel = observer(({ store }: any) => {
  const t = useT();
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '15px' }}>
      <div style={{ marginBottom: '20px', fontSize: '16px', fontWeight: 'bold' }}>
        {t('design_with_canva', 'Design with Canva')}
      </div>
      <Button
        className="invert"
        onClick={() => {
          const url = makeCanvaDesignOpenCallbackUrl({
            designId: 'new',
            width: store.width,
            height: store.height,
          });
          // Mở trang trung gian trong tab hiện tại
          window.location.href = url;
        }}
      >
        {t('open_canva', 'Open Canva')}
      </Button>
      <p style={{ marginTop: '15px', fontSize: '13px', color: '#666', lineHeight: '1.5' }}>
        {t('canva_description', 'Thiết kế trong Canva rồi quay lại để lấy ảnh về.')}
      </p>
    </div>
  );
});

const CanvaSection = {
  name: 'canva',
  Tab: (props: any) => {
    return (
      <SectionTab 
        name="In Logo Canva" 
        {...props} 
        onClick={() => {
          const url = makeCanvaDesignOpenCallbackUrl({
            designId: 'new',
            width: store.width,
            height: store.height,
          });
          window.location.href = url;
        }}
      >
        <img src="https://www.canva.com/favicon.ico" style={{ width: '20px', height: '20px' }} />
      </SectionTab>
    );
  },
  Panel: () => null,
};

const ActionControls = ({ store }: any) => {
  const t = useT();
  const close = useContext(CloseContext);
  const [load, setLoad] = useState(false);
  const fetch = useFetch();
  return (
    <div>
      <Button
        disabled={load}
        className="outline-none invert text-black"
        onClick={async () => {
          setLoad(true);
          const blob = await store.toBlob();
          const formData = new FormData();
          formData.append('file', blob, 'media.png');
          const data = await (
            await fetch('/media/upload-simple', {
              method: 'POST',
              body: formData,
            })
          ).json();
          close.setMedia([{ id: data.id, path: data.path }]);
          close.close();
        }}
      >
        {t('use_this_media', 'Use this media')}
      </Button>
    </div>
  );
};

const Polonto: FC<{
  setMedia: (params: { id: string; path: string }[]) => void;
  type?: 'image' | 'video';
  closeModal: () => void;
  width?: number;
  height?: number;
}> = (props) => {
  const { setMedia, closeModal } = props;

  const setActivateExitButton = useLaunchStore((e) => e.setActivateExitButton);
  useEffect(() => {
    setActivateExitButton?.(false);
    return () => { setActivateExitButton?.(true); };
  }, []);

  const user = useUser();
  const features = useMemo(() => {
    const sections = [...DEFAULT_SECTIONS];
    sections.splice(1, 0, CanvaSection);
    return [
      ...sections,
      ...(user?.tier?.image_generator ? [PictureGeneratorSection] : []),
    ] as any[];
  }, [user?.tier?.image_generator]);

  useEffect(() => {
    store.addPage({
      width: props.width || 540,
      height: props.height || 675,
    });
    return () => { store.clear(); };
  }, []);

  // Đọc ảnh từ sessionStorage (do canva-design/page.tsx lưu vào)
  useEffect(() => {
    const tryAddImage = (retries = 10) => {
      // Ưu tiên sessionStorage (file upload)
      const base64Image = sessionStorage.getItem('canva_export_image');
      // Fallback: URL param cũ
      const params = new URLSearchParams(window.location.search);
      const imageUrl = params.get('canva_image_url');

      const src = base64Image || imageUrl;
      if (!src) return;

      if (store.activePage) {
        try {
          store.activePage.addElement({
            type: 'image',
            src,
            x: 0,
            y: 0,
            width: props.width || 540,
            height: props.height || 675,
          });
          // Dọn dẹp
          sessionStorage.removeItem('canva_export_image');
          window.history.replaceState({}, document.title, window.location.pathname);
        } catch (e) {
          console.error('Error adding image from Canva:', e);
        }
      } else if (retries > 0) {
        setTimeout(() => tryAddImage(retries - 1), 200);
      }
    };

    tryAddImage();
  }, [store, props.width, props.height]);

  return (
    <div className="bg-white text-black relative z-[400] polonto">
      <CloseContext.Provider value={{ close: () => closeModal(), setMedia }}>
        <PolotnoContainer style={{ width: '100%', height: '700px' }}>
          <SidePanelWrap>
            <SidePanel store={store} sections={features} />
          </SidePanelWrap>
          <WorkspaceWrap>
            <Toolbar store={store} components={{ ActionControls }} />
            <Workspace store={store} />
            <ZoomButtons store={store} />
          </WorkspaceWrap>
        </PolotnoContainer>
      </CloseContext.Provider>
    </div>
  );
};

export default Polonto;