import { useState } from 'react';
import { Link } from 'react-router-dom';
import { environment } from '@/config/environment';
import { PageMeta } from '@/app/components/page-meta';
import { ADMIN_IMAGE_ACCEPT, validateAdminImage } from '@/features/admin/admin-image-upload';
import { adminMediaPreview } from '@/features/admin/admin-media';
import { AdminMediaPicker } from '@/features/admin/admin-media-picker';
import { useUploadAdminImageMutation } from '@/features/admin/admin-operations-api';
import { slugifyAdminValue } from '@/features/admin/admin-form-utils';
import {
  useRepairShowcaseQuery,
  useSaveRepairShowcaseMutation,
  type RepairShowcaseService,
} from '@/features/repair/repair-showcase-api';
import { repairError } from '@/features/repair-bookings/repair-utils';
import { resolveMediaUrl } from '@/shared/commerce';

export function Component() {
  const query = useRepairShowcaseQuery(true);
  const [editing, setEditing] = useState<string>();
  const [revision, setRevision] = useState(0);
  const [notice, setNotice] = useState('');
  const selected = query.data?.items.find((item) => item.id === editing);
  return (
    <section className="admin-page">
      <PageMeta
        noIndex
        title="Website services"
        description="Manage the repair service cards shown on the website."
      />
      <header className="admin-page-header">
        <div>
          <p className="repair-eyebrow">WEBSITE CONTENT</p>
          <h1>Repair service cards</h1>
          <p>
            Edit the title, short text, description and photo shown on the homepage and Services
            page. These cards do not set booking prices.
          </p>
        </div>
      </header>
      {notice && (
        <p className="repair-form-notice" role="status">
          {notice}
        </p>
      )}
      {query.isLoading && <p role="status">Loading services…</p>}
      {query.isError && (
        <p role="alert">
          {repairError(query.error)}{' '}
          <button type="button" onClick={() => void query.refetch()}>
            Retry
          </button>
        </p>
      )}
      {query.data && !query.isError && (
        <div className="repair-showcase-admin">
          <section>
            <div className="repair-catalog-list-heading">
              <h2>Saved services</h2>
              <button
                className="repair-secondary-button"
                type="button"
                onClick={() => {
                  setEditing(undefined);
                  setRevision((value) => value + 1);
                  setNotice('');
                }}
              >
                Add service
              </button>
            </div>
            <ul className="repair-showcase-admin__list">
              {query.data.items.map((service) => (
                <li key={service.id}>
                  {service.imageUrl ? (
                    <img src={resolveMediaUrl(service.imageUrl)} alt="" />
                  ) : (
                    <span className="repair-showcase-admin__placeholder" aria-hidden="true">
                      ✦
                    </span>
                  )}
                  <div>
                    <strong>{service.title}</strong>
                    <span>
                      {service.active ? 'Shown' : 'Hidden'} · Order {service.sortOrder}
                    </span>
                    <button
                      type="button"
                      className="repair-text-link"
                      onClick={() => {
                        setEditing(service.id);
                        setNotice('');
                      }}
                    >
                      Edit<span className="sr-only"> {service.title}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              className="repair-text-link"
              to="/services"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Services page ↗
            </Link>
          </section>
          <ServiceEditor
            key={`${selected?.id ?? 'new'}:${selected?.version ?? 0}:${revision}`}
            service={selected}
            onSaved={(item) => {
              setNotice(
                `${item.title} saved ${item.active ? 'and shown on the website' : 'as hidden'}.`,
              );
              setEditing(undefined);
              setRevision((value) => value + 1);
            }}
          />
        </div>
      )}
    </section>
  );
}

function ServiceEditor({
  service,
  onSaved,
}: {
  service?: RepairShowcaseService;
  onSaved: (service: RepairShowcaseService) => void;
}) {
  const [save, saving] = useSaveRepairShowcaseMutation();
  const [upload, uploading] = useUploadAdminImageMutation();
  const [title, setTitle] = useState(service?.title ?? '');
  const [slug, setSlug] = useState(service?.slug ?? '');
  const [summary, setSummary] = useState(service?.summary ?? '');
  const [description, setDescription] = useState(service?.description ?? '');
  const [imageMediaId, setImageMediaId] = useState<string | undefined>(service?.imageMediaId);
  const [previewUrl, setPreviewUrl] = useState(
    service?.imageUrl ? resolveMediaUrl(service.imageUrl) : '',
  );
  const [sortOrder, setSortOrder] = useState(service?.sortOrder ?? 0);
  const [active, setActive] = useState(service?.active ?? true);
  const [error, setError] = useState('');
  async function uploadFile(file?: File) {
    if (!file) return;
    const validation = validateAdminImage(file);
    if (validation) {
      setError(validation);
      return;
    }
    setError('');
    try {
      const result = await upload(file).unwrap();
      setImageMediaId(result.media.id);
      setPreviewUrl(adminMediaPreview(result.media));
    } catch (failure) {
      setError(repairError(failure));
    }
  }
  async function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const result = await save({
        id: service?.id,
        body: {
          title: title.trim(),
          slug: slug.trim() || slugifyAdminValue(title),
          summary: summary.trim(),
          description: description.trim(),
          imageMediaId: imageMediaId ?? null,
          sortOrder,
          active,
          ...(service ? { expectedVersion: service.version } : {}),
        },
      }).unwrap();
      onSaved(result);
    } catch (failure) {
      setError(repairError(failure));
    }
  }
  return (
    <form
      className="repair-job-form repair-showcase-editor"
      onSubmit={(event) => void submit(event)}
    >
      <h2>{service ? 'Edit service card' : 'Add service card'}</h2>
      <fieldset disabled={saving.isLoading || uploading.isLoading}>
        <label className="repair-field">
          Title
          <input
            required
            maxLength={120}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <label className="repair-field">
          URL slug
          <input
            maxLength={160}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            placeholder={slugifyAdminValue(title)}
          />
        </label>
        <p className="repair-price-note">Changing the URL slug changes links to this service.</p>
        <label className="repair-field">
          Short description
          <input
            required
            maxLength={240}
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
          />
        </label>
        <label className="repair-field">
          Full description
          <textarea
            required
            maxLength={1200}
            rows={5}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>
        <label className="repair-field">
          Upload service photo
          <input
            type="file"
            accept={ADMIN_IMAGE_ACCEPT}
            onChange={(event) => void uploadFile(event.target.files?.[0])}
          />
        </label>
        {uploading.isLoading && <p role="status">Uploading photo…</p>}
        {previewUrl && (
          <img
            className="repair-showcase-editor__preview"
            src={previewUrl}
            alt="Selected service photo preview"
          />
        )}
        <AdminMediaPicker
          label="Or choose an existing photo"
          value={imageMediaId}
          onChange={(id) => {
            setImageMediaId(id);
            setPreviewUrl(id ? resolveMediaUrl(`${environment.apiBaseUrl}media/${id}/card`) : '');
          }}
        />
        <label className="repair-field">
          Display order
          <input
            type="number"
            required
            min={0}
            max={9999}
            step={1}
            value={sortOrder}
            onChange={(event) => setSortOrder(Number(event.target.value))}
          />
        </label>
        <label className="reels-visibility">
          <input
            type="checkbox"
            checked={active}
            onChange={(event) => setActive(event.target.checked)}
          />{' '}
          Show on website
        </label>
        {error && (
          <p className="repair-form-error" role="alert">
            {error}
          </p>
        )}
        <button className="repair-button" type="submit">
          {saving.isLoading ? 'Saving…' : 'Save service'}
        </button>
      </fieldset>
    </form>
  );
}
