import { DownloadToken } from "./DownloadToken";

export function ClosingDownload() {
  return (
    <section className="end">
      <i className="pl e2 d-chillimomo" />
      <i className="pl e1 d-maggi" />
      <i className="pl e3 d-coffee" />
      <div className="tx">
        <h2>Hungry? Obviously.</h2>
        <DownloadToken />
      </div>
    </section>
  );
}
