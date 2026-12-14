import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const bucket = 'institution-media'
const logoPath = 'branding/logo'
const maxFileSize = 100 * 1024 * 1024
const acceptedLogoTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

const configs = {
  gallery: {
    table: 'gallery',
    title: 'छायाचित्रे',
    fields: [
      { key: 'title', type: 'text', label: 'छायाचित्राचे नाव' },
      { key: 'category', type: 'select', label: 'प्रवर्ग', options: ['गुरुकुल', 'विद्यार्थी', 'कीर्तन व भजन', 'सांस्कृतिक कार्यक्रम', 'सण आणि उत्सव', 'इतर उपक्रम'], required: true },
      { key: 'image_url', type: 'image', label: 'छायाचित्र', required: true },
      { key: 'is_published', type: 'boolean', label: 'सार्वजनिक' },
    ],
    mediaFields: ['image_url'],
  },
  teachers: {
    table: 'teachers',
    title: 'शिक्षक',
    fields: [
      { key: 'name', type: 'text', label: 'नाव', required: true },
      { key: 'designation', type: 'text', label: 'हुद्दा' },
      { key: 'subject', type: 'text', label: 'विषय' },
      { key: 'photograph_url', type: 'image', label: 'छायाचित्र' },
      { key: 'is_published', type: 'boolean', label: 'सार्वजनिक' },
    ],
    mediaFields: ['photograph_url'],
  },
  students: {
    table: 'students',
    title: 'विद्यार्थी',
    fields: [
      { key: 'name', type: 'text', label: 'नाव', required: true },
      { key: 'category', type: 'text', label: 'प्रवर्ग' },
      { key: 'description', type: 'textarea', label: 'माहिती' },
      { key: 'photograph_url', type: 'image', label: 'छायाचित्र' },
      { key: 'is_published', type: 'boolean', label: 'सार्वजनिक' },
    ],
    mediaFields: ['photograph_url'],
  },
  events: {
    table: 'events',
    title: 'कार्यक्रम',
    fields: [
      { key: 'title', type: 'text', label: 'कार्यक्रमाचे नाव', required: true },
      { key: 'event_date', type: 'date', label: 'दिनांक', required: true },
      { key: 'description', type: 'textarea', label: 'माहिती' },
      { key: 'image_url', type: 'image', label: 'छायाचित्र' },
      { key: 'is_published', type: 'boolean', label: 'सार्वजनिक' },
    ],
    mediaFields: ['image_url'],
  },
  videos: {
    table: 'videos',
    title: 'व्हिडिओ',
    fields: [
      { key: 'title', type: 'text', label: 'व्हिडिओचे नाव', required: true },
      { key: 'url', type: 'url', label: 'व्हिडिओ URL', required: true },
      { key: 'url', type: 'video', label: 'किंवा व्हिडिओ फाइल अपलोड करा' },
      { key: 'platform', type: 'select', label: 'माध्यम', options: ['youtube', 'youtube_shorts', 'facebook', 'instagram'], required: true },
      { key: 'category', type: 'text', label: 'प्रवर्ग', required: true },
      { key: 'thumbnail_url', type: 'url', label: 'थंबनेल URL (ऐच्छिक)' },
      { key: 'is_published', type: 'boolean', label: 'सार्वजनिक' },
    ],
    mediaFields: ['url'],
  },
  social: {
    table: 'social_links',
    title: 'सोशल मीडिया',
    fields: [
      { key: 'platform', type: 'select', label: 'माध्यम', options: ['youtube', 'facebook', 'instagram'], required: true },
      { key: 'url', type: 'url', label: 'प्रोफाइल / पेज URL', required: true },
      { key: 'is_published', type: 'boolean', label: 'सार्वजनिक' },
    ],
    uniqueKey: 'platform',
    mediaFields: [],
  },
  notices: {
    table: 'notices',
    title: 'सूचना',
    fields: [
      { key: 'title', type: 'text', label: 'मराठी शीर्षक', required: true },
      { key: 'title_english', type: 'text', label: 'English title' },
      { key: 'body', type: 'textarea', label: 'मराठी मजकूर' },
      { key: 'body_english', type: 'textarea', label: 'English text' },
      { key: 'is_published', type: 'boolean', label: 'सार्वजनिक' },
    ],
    mediaFields: [],
  },
  courses: {
    table: 'courses',
    title: 'अभ्यासक्रम',
    fields: [
      { key: 'title_marathi', type: 'text', label: 'मराठी नाव', required: true },
      { key: 'title_english', type: 'text', label: 'English name' },
      { key: 'description_marathi', type: 'textarea', label: 'मराठी माहिती' },
      { key: 'description_english', type: 'textarea', label: 'English text' },
      { key: 'display_order', type: 'number', label: 'क्रम' },
      { key: 'is_published', type: 'boolean', label: 'सार्वजनिक' },
    ],
    mediaFields: [],
  },
  facilities: {
    table: 'facilities',
    title: 'सुविधा',
    fields: [
      { key: 'title_marathi', type: 'text', label: 'मराठी नाव', required: true },
      { key: 'title_english', type: 'text', label: 'English name' },
      { key: 'description_marathi', type: 'textarea', label: 'मराठी माहिती' },
      { key: 'description_english', type: 'textarea', label: 'English text' },
      { key: 'photograph_url', type: 'image', label: 'छायाचित्र' },
      { key: 'display_order', type: 'number', label: 'क्रम' },
      { key: 'is_published', type: 'boolean', label: 'सार्वजनिक' },
    ],
    mediaFields: ['photograph_url'],
  },
}

function emptyValues(fields) {
  return Object.fromEntries(fields.map(({ key, type }) => [
    key,
    type === 'boolean' ? true : type === 'number' ? 0 : '',
  ]))
}

function storagePathFromUrl(value) {
  if (!value || !supabase) return null
  const marker = `/storage/v1/object/public/${bucket}/`
  try {
    const pathname = new URL(value).pathname
    const markerIndex = pathname.indexOf(marker)
    if (markerIndex < 0) return null
    return pathname.slice(markerIndex + marker.length).split('/').map(decodeURIComponent).join('/')
  } catch {
    return null
  }
}

function validateUrl(value) {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}

function logoPublicUrl(setting, updatedAt) {
  if (setting?.bucket !== bucket || typeof setting.path !== 'string' || !setting.path) return ''
  const { data } = supabase.storage.from(bucket).getPublicUrl(setting.path)
  const url = new URL(data.publicUrl)
  url.searchParams.set('v', updatedAt || '')
  return url.toString()
}

function LogoManager({ lang }) {
  const [file, setFile] = useState(null)
  const [logoUrl, setLogoUrl] = useState('')
  const [status, setStatus] = useState('')
  const [isError, setIsError] = useState(false)
  const [saving, setSaving] = useState(false)
  const mr = lang === 'mr'

  useEffect(() => {
    let active = true
    if (!supabase) return () => { active = false }
    supabase.from('site_settings').select('value,updated_at').eq('key', 'logo').maybeSingle()
      .then(({ data, error }) => {
        if (!active) return
        if (error) {
          setIsError(true)
          setStatus(error.message)
          return
        }
        setLogoUrl(data ? logoPublicUrl(data.value, data.updated_at) : '')
      })
    return () => { active = false }
  }, [])

  const saveLogo = async event => {
    event.preventDefault()
    if (!supabase || !file) return
    const form = event.currentTarget
    setSaving(true)
    setStatus('')
    setIsError(false)

    const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
    if (sessionError || !sessionData.session) {
      setIsError(true)
      setStatus(sessionError?.message || (mr ? 'पुन्हा लॉगिन करा.' : 'Please sign in again.'))
      setSaving(false)
      return
    }

    const { error: uploadError } = await supabase.storage.from(bucket).upload(logoPath, file, {
      cacheControl: '0',
      contentType: file.type,
      upsert: true,
    })
    if (uploadError) {
      setIsError(true)
      setStatus(uploadError.message)
      setSaving(false)
      return
    }

    const updatedAt = new Date().toISOString()
    const { error: settingError } = await supabase.from('site_settings').upsert({
      key: 'logo',
      value: { bucket, path: logoPath },
      updated_at: updatedAt,
    }, { onConflict: 'key' })
    if (settingError) {
      setIsError(true)
      setStatus(settingError.message)
      setSaving(false)
      return
    }

    setLogoUrl(logoPublicUrl({ bucket, path: logoPath }, updatedAt))
    setFile(null)
    form.reset()
    setStatus(mr ? 'संस्थेचा लोगो यशस्वीरीत्या अद्ययावत केला.' : 'Institution logo updated successfully.')
    setSaving(false)
  }

  return (
    <div className="manager">
      <div className="manager-head">
        <h2>{mr ? 'संस्थेचा लोगो' : 'Institution logo'}</h2>
        <span>{mr ? 'Supabase मधून थेट दाखवला जातो' : 'Displayed directly from Supabase'}</span>
      </div>
      {logoUrl && <img className="logo-manager-preview" src={logoUrl} alt={mr ? 'सध्याचा संस्थेचा लोगो' : 'Current institution logo'} />}
      <form className="logo-manager-form" onSubmit={saveLogo}>
        <label>
          {mr ? 'नवीन लोगो प्रतिमा निवडा' : 'Choose a new logo image'}
          <input
            type="file"
            accept={acceptedLogoTypes.join(',')}
            required
            onChange={event => {
              const nextFile = event.target.files?.[0] || null
              setFile(nextFile)
              setStatus('')
              setIsError(false)
              if (nextFile && !acceptedLogoTypes.includes(nextFile.type)) {
                setFile(null)
                setIsError(true)
                setStatus(mr ? 'JPEG, PNG, WebP किंवा GIF प्रतिमा निवडा.' : 'Choose a JPEG, PNG, WebP or GIF image.')
              } else if (nextFile && nextFile.size > maxFileSize) {
                setFile(null)
                setIsError(true)
                setStatus(mr ? 'फाइलचा आकार 100 MB पेक्षा कमी असावा.' : 'The file must be smaller than 100 MB.')
              }
            }}
          />
        </label>
        <p>{mr ? 'लोगो सुरक्षितपणे विद्यमान institution-media स्टोरेजमध्ये बदलला जाईल.' : 'The logo will replace the existing file in the institution-media storage bucket.'}</p>
        <button className="btn primary" type="submit" disabled={!file || saving}>
          {saving ? (mr ? 'जतन होत आहे…' : 'Saving…') : (mr ? 'लोगो अद्ययावत करा' : 'Update logo')}
        </button>
      </form>
      {status && <div className={`form-status${isError ? ' error' : ''}`} role={isError ? 'alert' : 'status'}>{status}</div>}
    </div>
  )
}

async function getRows(config) {
  const query = supabase.from(config.table).select('*')
  return config.table === 'social_links'
    ? query.order('platform')
    : query.order('created_at', { ascending: false })
}

export default function AdminManager({ tab, lang }) {
  const config = configs[tab]
  const [rows, setRows] = useState([])
  const [form, setForm] = useState(() => config ? emptyValues(config.fields) : {})
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(Boolean(supabase))
  const [upload, setUpload] = useState(null)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [pendingFiles, setPendingFiles] = useState({})
  const [previews, setPreviews] = useState({})

  useEffect(() => () => {
    Object.values(previews).forEach(url => URL.revokeObjectURL(url))
  }, [previews])

  const load = useCallback(async () => {
    if (!supabase || !config) return
    setLoading(true)
    const { data, error: loadError } = await getRows(config)
    if (loadError) {
      setError(true)
      setStatus(loadError.message)
    } else {
      setRows(data || [])
    }
    setLoading(false)
  }, [config])

  useEffect(() => {
    let active = true
    if (!supabase || !config) return () => { active = false }
    getRows(config).then(({ data, error: loadError }) => {
      if (!active) return
      if (loadError) {
        setError(true)
        setStatus(loadError.message)
      } else {
        setRows(data || [])
      }
      setLoading(false)
    })
    return () => { active = false }
  }, [config])

  if (tab === 'branding') return <LogoManager lang={lang} />

  if (!config) {
    return <div className="manager"><p>{lang === 'mr' ? 'हा विभाग उपलब्ध नाही.' : 'This section is unavailable.'}</p></div>
  }

  const setField = (key, value) => setForm(previous => ({ ...previous, [key]: value }))

  const chooseFile = (field, file, type) => {
    if (!file) return
    const validTypePrefix = type === 'image' ? 'image/' : 'video/'
    if (!file.type.startsWith(validTypePrefix)) {
      setError(true)
      setStatus(type === 'image' ? 'वैध प्रतिमा निवडा.' : 'वैध व्हिडिओ निवडा.')
      return
    }
    if (file.size > maxFileSize) {
      setError(true)
      setStatus('फाइलचा आकार 100 MB पेक्षा कमी असावा.')
      return
    }
    const previewUrl = URL.createObjectURL(file)
    setPendingFiles(previous => ({ ...previous, [field]: file }))
    setPreviews(previous => ({ ...previous, [field]: previewUrl }))
    setError(false)
    setStatus('')
  }

  const uploadFile = async (field, file) => {
    if (!file || !supabase) return
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
    if (sessionError || !sessionData.session) {
      setError(true)
      setStatus(sessionError?.message || 'पुन्हा लॉगिन करा.')
      return
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
    const uniqueId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`
    const path = `${tab}/${uniqueId}-${safeName}`
    const baseUrl = import.meta.env.VITE_SUPABASE_URL
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!baseUrl || !anonKey) {
      setError(true)
      setStatus('Supabase configuration is required.')
      return
    }

    setError(false)
    setStatus('')
    setUpload({ field, progress: 0 })
    const encodedPath = path.split('/').map(encodeURIComponent).join('/')
    const request = new XMLHttpRequest()
    request.open('POST', `${baseUrl}/storage/v1/object/${bucket}/${encodedPath}`)
    request.setRequestHeader('Authorization', `Bearer ${sessionData.session.access_token}`)
    request.setRequestHeader('apikey', anonKey)
    request.setRequestHeader('Content-Type', file.type)
    request.setRequestHeader('Cache-Control', 'max-age=3600')
    request.upload.onprogress = event => {
      if (event.lengthComputable) setUpload({ field, progress: Math.round((event.loaded / event.total) * 100) })
    }
    request.onload = () => {
      if (request.status < 200 || request.status >= 300) {
        let message = request.responseText
        try {
          const response = JSON.parse(request.responseText)
          message = response.message || response.error || message
        } catch {
          // Keep the storage response text for the error message.
        }
        setError(true)
        setStatus(message || `Upload failed (${request.status}).`)
        setUpload(null)
        return
      }
      const { data } = supabase.storage.from(bucket).getPublicUrl(path)
      setForm(previous => ({ ...previous, [field]: data.publicUrl }))
      setPendingFiles(previous => {
        const next = { ...previous }
        delete next[field]
        return next
      })
      setPreviews(previous => {
        const next = { ...previous }
        delete next[field]
        return next
      })
      setUpload(null)
      setError(false)
      setStatus('फाइल अपलोड झाली.')
    }
    request.onerror = () => {
      setError(true)
      setStatus('नेटवर्क त्रुटीमुळे अपलोड अयशस्वी झाला.')
      setUpload(null)
    }
    request.onabort = () => {
      setError(true)
      setStatus('अपलोड रद्द झाला.')
      setUpload(null)
    }
    request.ontimeout = () => {
      setError(true)
      setStatus('अपलोडला वेळ लागला. पुन्हा प्रयत्न करा.')
      setUpload(null)
    }
    request.timeout = 120000
    request.send(file)
  }

  const save = async event => {
    event.preventDefault()
    if (!supabase || upload) return
    setError(false)
    setStatus('')

    const invalidUrl = config.fields
      .filter(field => field.type === 'url' && field.required)
      .some(field => !validateUrl(form[field.key] || ''))
    const invalidOptionalUrl = config.fields
      .filter(field => field.type === 'url' && !field.required)
      .some(field => form[field.key] && !validateUrl(form[field.key]))
    if (invalidUrl || invalidOptionalUrl) {
      setError(true)
      setStatus('वैध HTTPS URL द्या.')
      return
    }
    const missing = config.fields.find(field => field.required && !String(form[field.key] || '').trim())
    if (missing) {
      setError(true)
      setStatus(`${missing.label} आवश्यक आहे.`)
      return
    }

    const payload = { ...form, updated_at: new Date().toISOString() }
    if (tab === 'notices') payload.published_at = form.is_published ? new Date().toISOString() : null
    const oldRow = editing ? rows.find(row => row.id === editing) : null
    const query = config.uniqueKey && !editing
      ? supabase.from(config.table).upsert(payload, { onConflict: config.uniqueKey })
      : editing
        ? supabase.from(config.table).update(payload).eq('id', editing)
        : supabase.from(config.table).insert(payload)
    setSaving(true)
    const { error: saveError } = await query
    if (saveError) {
      setSaving(false)
      setError(true)
      setStatus(saveError.message)
      return
    }

    const replacedMedia = (config.mediaFields || [])
      .map(key => oldRow?.[key] && oldRow[key] !== form[key] ? oldRow[key] : null)
      .filter(Boolean)
    let cleanupMessage = ''
    for (const mediaUrl of replacedMedia) {
      const path = storagePathFromUrl(mediaUrl)
      if (path) {
        const { error: removeError } = await supabase.storage.from(bucket).remove([path])
        if (removeError) cleanupMessage = ` नोंद जतन झाली; जुनी फाइल हटवता आली नाही: ${removeError.message}`
      }
    }
    setError(Boolean(cleanupMessage))
    setStatus(cleanupMessage || (lang === 'mr' ? 'नोंद यशस्वीरित्या साठवली.' : 'Record saved successfully.'))
    setSaving(false)
    setEditing(null)
    setShowForm(false)
    setForm(emptyValues(config.fields))
    await load()
  }

  const edit = row => {
    setEditing(row.id)
    setForm(Object.fromEntries(config.fields.map(({ key, type }) => [
      key,
      row[key] ?? (type === 'boolean' ? true : ''),
    ])))
    setShowForm(true)
    setStatus('')
    setError(false)
  }

  const remove = async row => {
    if (!supabase || !window.confirm(lang === 'mr' ? 'ही नोंद हटवायची?' : 'Delete this record?')) return
    setError(false)
    setStatus('')
    setDeletingId(row.id)
    const { error: deleteError } = await supabase.from(config.table).delete().eq('id', row.id)
    if (deleteError) {
      setDeletingId(null)
      setError(true)
      setStatus(deleteError.message)
      return
    }
    let cleanupMessage = ''
    for (const key of config.mediaFields || []) {
      const path = storagePathFromUrl(row[key])
      if (path) {
        const { error: removeError } = await supabase.storage.from(bucket).remove([path])
        if (removeError) cleanupMessage = ` नोंद हटवली; फाइल हटवता आली नाही: ${removeError.message}`
      }
    }
    setError(Boolean(cleanupMessage))
    setStatus(cleanupMessage || (lang === 'mr' ? 'नोंद हटवली.' : 'Record deleted.'))
    setDeletingId(null)
    await load()
  }

  const beginNew = () => {
    setEditing(null)
    setForm(emptyValues(config.fields))
    setShowForm(value => !value)
    setStatus('')
    setError(false)
  }

  return (
    <div className="manager">
      <div className="manager-head">
        <div><h2>{config.title}</h2><span>{lang === 'mr' ? 'व्यवस्थापन' : 'Management'}</span></div>
        <button className="btn primary" type="button" onClick={beginNew}>
          {showForm ? (lang === 'mr' ? 'बंद करा' : 'Close') : (lang === 'mr' ? 'नवीन नोंद' : 'Add new')}
        </button>
      </div>
      {status && <div className={`form-status${error ? ' error' : ''}`} role={error ? 'alert' : 'status'}>{status}</div>}
      {showForm && (
        <form className="admin-record-form" onSubmit={save}>
          <div className="form-grid">
            {config.fields.map((field, index) => {
              const { key, type, label } = field
              const fieldId = `${tab}-${key}-${index}`
              return (
                <label className={type === 'textarea' ? 'full' : ''} key={fieldId} htmlFor={fieldId}>
                  {label}
                  {type === 'select' && (
                    <select id={fieldId} value={form[key] ?? ''} required={field.required} onChange={event => setField(key, event.target.value)}>
                      <option value="" disabled>निवडा</option>
                      {field.options.map(option => <option key={option} value={option}>{option}</option>)}
                    </select>
                  )}
                  {type === 'text' && <input id={fieldId} value={form[key] ?? ''} required={field.required} maxLength="200" onChange={event => setField(key, event.target.value)} />}
                  {type === 'url' && <input id={fieldId} type="url" inputMode="url" value={form[key] ?? ''} required={field.required} placeholder="https://" onChange={event => setField(key, event.target.value.trim())} />}
                  {type === 'number' && <input id={fieldId} type="number" min="0" step="1" value={form[key] ?? 0} onChange={event => setField(key, Number(event.target.value))} />}
                  {type === 'date' && <input id={fieldId} type="date" value={form[key] ?? ''} required={field.required} onChange={event => setField(key, event.target.value)} />}
                  {type === 'textarea' && <textarea id={fieldId} rows="4" maxLength="5000" value={form[key] ?? ''} onChange={event => setField(key, event.target.value)} />}
                  {type === 'boolean' && <input id={fieldId} type="checkbox" checked={Boolean(form[key])} onChange={event => setField(key, event.target.checked)} />}
                  {(type === 'image' || type === 'video') && (
                    <div className="upload-control">
                      <input
                        id={fieldId}
                        type="file"
                        accept={type === 'image' ? 'image/*' : 'video/*'}
                        onChange={event => chooseFile(key, event.target.files?.[0], type)}
                      />
                      {pendingFiles[key] && <span>{pendingFiles[key].name}</span>}
                      {pendingFiles[key] && <button className="btn outline" type="button" disabled={Boolean(upload)} onClick={() => uploadFile(key, pendingFiles[key])}>अपलोड करा / Upload</button>}
                      {upload?.field === key && (
                        <div className="upload-progress">
                          <progress max="100" value={upload.progress} aria-label="Upload progress" />
                          <span>{upload.progress}%</span>
                        </div>
                      )}
                      {type === 'image' && (previews[key] || form[key]) && <img src={previews[key] || form[key]} alt="पूर्वावलोकन" loading="lazy" />}
                      {type === 'video' && previews[key] && <video className="video-preview" controls src={previews[key]} />}
                      {type === 'video' && form[key] && !previews[key] && <a href={form[key]} target="_blank" rel="noreferrer">व्हिडिओ उघडा / Open video</a>}
                      <small>प्रतिमा किंवा व्हिडिओ कमाल 100 MB.</small>
                    </div>
                  )}
                </label>
              )
            })}
          </div>
          <button className="btn primary" disabled={Boolean(upload) || saving}>{upload ? 'अपलोड सुरू आहे…' : saving ? 'साठवत आहे…' : editing ? 'नोंद बदला' : 'नोंद साठवा'}</button>
        </form>
      )}
      <div className="records admin-record-list">
        {loading && <p className="loading">लोड होत आहे…</p>}
        {!loading && rows.map(row => (
          <article key={row.id}>
            {config.mediaFields?.map(key => row[key] && <img className="record-preview" key={key} src={row[key]} alt="" loading="lazy" />)}
            {(row.title || row.name || row.title_marathi || row.platform) && <div><small>नाव</small><span>{row.title || row.name || row.title_marathi || row.platform}</span></div>}
            {row.category && <div><small>प्रवर्ग</small><span>{row.category}</span></div>}
            {row.event_date && <div><small>दिनांक</small><span>{row.event_date}</span></div>}
            {row.is_published !== undefined && <div><small>स्थिती</small><span>{row.is_published ? 'प्रकाशित' : 'अप्रकाशित'}</span></div>}
            <button className="btn outline" type="button" disabled={deletingId === row.id} onClick={() => edit(row)}>बदला</button>
            <button className="btn danger" type="button" disabled={deletingId === row.id} onClick={() => remove(row)}>{deletingId === row.id ? 'हटवत आहे…' : 'हटवा'}</button>
          </article>
        ))}
        {!loading && !rows.length && <p>{lang === 'mr' ? 'नोंदी उपलब्ध नाहीत.' : 'No records found.'}</p>}
      </div>
    </div>
  )
}
