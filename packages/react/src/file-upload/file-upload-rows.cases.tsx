import {
  FileUploadButton,
  FileUploadItem,
} from "@lynstack/gom-react/file-upload";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { XIcon } from "@lynstack/gom-react/icons/x";

import { FileUploadDrawn } from "./file-upload-drawn.cases.tsx";

/** What a case that shows one state does with a file, or with a press: nothing. */
function ignore(): void {
  // The state is all there is to see.
}

/** The button that removes the file `name`. */
function remove(name: string): ReactNode {
  return (
    <IconButton label={`Xóa ${name}`} onClick={ignore} size="sm">
      <XIcon />
    </IconButton>
  );
}

/** An area with a file in each state: uploaded in part, done with a picture, failed, and only named. */
const rows: ReactNode = (
  <FileUploadDrawn action="Thêm tệp" size="sm">
    <FileUploadItem
      actions={remove("bao-cao-thang-12.pdf")}
      detail="62%"
      name="bao-cao-thang-12.pdf"
      progress={62}
    />
    <FileUploadItem
      actions={remove("Ảnh chụp Ễnh ương.jpg")}
      detail="840 KB"
      done
      name="Ảnh chụp Ễnh ương.jpg"
      picture={<span className="size-full bg-identity-1" />}
    />
    <FileUploadItem
      actions={remove("ghi-am-cuoc-hop.m4a")}
      error="Mất kết nối"
      name="ghi-am-cuoc-hop.m4a"
    />
    <FileUploadItem name="chi-co-ten" />
  </FileUploadDrawn>
);

/** An area that takes no more files, with one that can be removed still. */
const full: ReactNode = (
  <FileUploadDrawn
    action="Thêm tệp"
    description="Đã đủ 10 tệp, xóa bớt để thêm"
    disabled
    size="sm"
  >
    <FileUploadItem
      actions={remove("hoa-don.pdf")}
      detail="120 KB"
      done
      name="hoa-don.pdf"
    />
  </FileUploadDrawn>
);

/** Words and names that are too long for their place, with spaces and without. */
const long: ReactNode = (
  <FileUploadDrawn
    action="ChọnTệpTừMáyTínhHoặcĐiệnThoạiCủaBạnĐểTảiLên"
    description="huong_dan_ve_loai_tep_khong_co_khoang_trang_nao_de_xuong_dong"
    error="bien_ban_hop_dong_hop_tac_phan_phoi_gom_su.png không phải là PDF."
    label="TệpĐínhKèmCủaHợpĐồngHợpTácPhânPhốiGốmSứPhíaBắc"
    size="sm"
  >
    <FileUploadItem
      actions={remove("bien-ban.pdf")}
      detail="Đã tải lên lúc 9 giờ 41 phút sáng nay, 3,4 MB"
      name="bien-ban-hop-dong-hop-tac-phan-phoi-gom-su-phia-bac-2026.pdf"
    />
    <FileUploadItem
      actions={remove("ban-ghi.sql")}
      error="may-chu-khong-tra-loi-sau-nam-lan-thu-lai-lien-tiep"
      name="Bản ghi không có phần mở rộng mà tên lại rất dài. Hết"
    />
  </FileUploadDrawn>
);

/** Vietnamese with stacked accents, in each of the words. */
const accents: ReactNode = (
  <FileUploadDrawn
    action="CHỌN TỆP DỄ ĐỌC"
    description="ẤỄỖỰ ấễỗự, tối đa 20 MB"
    dropText="hoặc THẢ Ở ĐÂY"
    label="ẤỄỖỰ ấễỗự"
  >
    <FileUploadItem detail="HỖ TRỢ, TỰ ĐỘNG" name="DỄ ĐỌC ẤỄỖỰ.pdf" />
  </FileUploadDrawn>
);

/** Two buttons that open the window of files: a primary one, and one that is disabled. */
const buttons: ReactNode = (
  <div className="flex flex-wrap items-center gap-3">
    <FileUploadButton
      multiple
      onFilesReject={ignore}
      onFilesSelect={ignore}
      variant="primary"
    >
      Tải tệp lên
    </FileUploadButton>
    <FileUploadButton
      disabled
      onFilesReject={ignore}
      onFilesSelect={ignore}
      size="sm"
    >
      Đính kèm
    </FileUploadButton>
  </div>
);

export { accents, buttons, full, long, rows };
