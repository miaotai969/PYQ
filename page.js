'use client'
import { useState, useEffect, useRef } from 'react'

const css = `
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg: #ffffff; --bg-secondary: #f5f5f4; --bg-tertiary: #f0ede8;
  --text: #1a1a1a; --text-secondary: #6b6b6b; --text-tertiary: #a0a0a0;
  --border: rgba(0,0,0,0.12); --border-md: rgba(0,0,0,0.22);
  --radius-md: 8px; --radius-lg: 12px;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1c1c1c; --bg-secondary: #252525; --bg-tertiary: #2e2e2e;
    --text: #f0f0f0; --text-secondary: #a0a0a0; --text-tertiary: #666;
    --border: rgba(255,255,255,0.1); --border-md: rgba(255,255,255,0.2);
  }
}
body { font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif; background: var(--bg-tertiary); color: var(--text); min-height: 100vh; padding: 24px 16px 60px; }
.container { max-width: 720px; margin: 0 auto; }
.header { text-align: center; margin-bottom: 28px; }
.header h1 { font-size: 22px; font-weight: 600; margin-bottom: 6px; }
.header p { font-size: 14px; color: var(--text-secondary); }
.card { background: var(--bg); border-radius: var(--radius-lg); border: 0.5px solid var(--border); padding: 20px 22px; margin-bottom: 14px; }
.card-title { font-size: 15px; font-weight: 600; margin-bottom: 14px; display: flex; align-items: center; gap: 8px; }
.step { width: 22px; height: 22px; border-radius: 50%; background: var(--text); color: var(--bg); font-size: 11px; font-weight: 600; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
label { font-size: 13px; color: var(--text-secondary); display: block; margin-bottom: 6px; }
.row { margin-bottom: 14px; }
.row:last-child { margin-bottom: 0; }
textarea, input[type=text] { width: 100%; padding: 10px 12px; font-size: 14px; font-family: inherit; border: 0.5px solid var(--border); border-radius: var(--radius-md); background: var(--bg-secondary); color: var(--text); line-height: 1.6; transition: border-color 0.15s; }
textarea { resize: vertical; }
textarea:focus, input[type=text]:focus { outline: none; border-color: var(--border-md); background: var(--bg); }
.btn { padding: 9px 18px; border-radius: var(--radius-md); font-size: 14px; font-weight: 500; cursor: pointer; border: none; transition: opacity 0.15s, transform 0.1s; font-family: inherit; }
.btn:active { transform: scale(0.98); }
.btn-primary { background: var(--text); color: var(--bg); }
.btn-primary:hover { opacity: .85; }
.btn-primary:disabled { opacity: .4; cursor: not-allowed; transform: none; }
.btn-outline { background: transparent; color: var(--text); border: 0.5px solid var(--border-md); }
.btn-outline:hover { background: var(--bg-secondary); }
.btn-sm { padding: 5px 12px; font-size: 12px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chip { padding: 5px 12px; border-radius: 20px; font-size: 13px; cursor: pointer; border: 0.5px solid var(--border); color: var(--text-secondary); background: transparent; font-family: inherit; transition: all 0.15s; }
.chip.selected { border-color: var(--text); color: var(--text); background: var(--bg-secondary); font-weight: 500; }
.hint { font-size: 12px; color: var(--text-tertiary); margin-top: 6px; line-height: 1.5; }
.divider { border: none; border-top: 0.5px solid var(--border); margin: 16px 0; }
.sample-list { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
.sample-item { display: flex; align-items: flex-start; gap: 8px; padding: 9px 11px; background: var(--bg-secondary); border-radius: var(--radius-md); font-size: 13px; color: var(--text-secondary); line-height: 1.5; }
.sample-num { flex-shrink: 0; width: 18px; height: 18px; border-radius: 50%; background: var(--border); display: flex; align-items: center; justify-content: center; font-size: 10px; color: var(--text-tertiary); margin-top: 1px; }
.sample-del { margin-left: auto; cursor: pointer; color: var(--text-tertiary); font-size: 18px; line-height: 1; flex-shrink: 0; padding: 0 2px; }
.sample-del:hover { color: var(--text); }
.style-mode-btn { padding: 8px 16px; border-radius: var(--radius-md); font-size: 13px; font-weight: 500; cursor: pointer; border: 0.5px solid var(--border); background: transparent; color: var(--text-secondary); font-family: inherit; transition: all 0.15s; flex: 1; text-align: center; }
.style-mode-btn.active { background: var(--text); color: var(--bg); border-color: var(--text); }
.style-mode-btn:hover:not(.active) { background: var(--bg-secondary); color: var(--text); }
.ref-item { display: flex; align-items: flex-start; gap: 8px; padding: 9px 11px; background: var(--bg-secondary); border-radius: var(--radius-md); margin-bottom: 6px; font-size: 13px; line-height: 1.5; color: var(--text-secondary); }
.ref-item.disabled { opacity: .4; }
.ref-toggle { flex-shrink: 0; width: 18px; height: 18px; border-radius: 50%; background: var(--border); display: flex; align-items: center; justify-content: center; font-size: 10px; color: var(--text-tertiary); margin-top: 1px; cursor: pointer; }
.ref-toggle.on { background: var(--text); color: var(--bg); }
.prog-bar { width: 100%; height: 3px; background: var(--bg-secondary); border-radius: 2px; overflow: hidden; margin-bottom: 10px; }
.prog-fill { height: 100%; background: var(--text); border-radius: 2px; transition: width .3s; }
.queue-item { display: flex; align-items: center; gap: 8px; padding: 7px 10px; border-radius: var(--radius-md); font-size: 13px; color: var(--text-secondary); margin-bottom: 4px; background: var(--bg-secondary); }
.queue-item.done { color: var(--text); }
.result-card { background: var(--bg); border: 0.5px solid var(--border); border-radius: var(--radius-lg); padding: 14px 16px; margin-bottom: 10px; }
.result-meta { display: flex; justify-content: space-between; font-size: 11px; color: var(--text-tertiary); margin-bottom: 8px; }
.result-textarea { width: 100%; border: none; background: transparent; font-family: inherit; font-size: 15px; line-height: 1.8; color: var(--text); resize: none; padding: 0; }
.result-textarea:focus { outline: none; }
.result-actions { display: flex; gap: 6px; margin-top: 10px; padding-top: 10px; border-top: 0.5px solid var(--border); flex-wrap: wrap; }
.stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; margin-bottom: 14px; }
.stat-card { background: var(--bg-secondary); border-radius: var(--radius-md); padding: 10px 12px; text-align: center; }
.stat-num { font-size: 22px; font-weight: 600; }
.stat-lbl { font-size: 11px; color: var(--text-tertiary); margin-top: 2px; }
.spinner { display: inline-block; width: 13px; height: 13px; border: 2px solid var(--border); border-top-color: var(--text); border-radius: 50%; animation: spin .7s linear infinite; vertical-align: middle; margin-right: 4px; flex-shrink: 0; }
@keyframes spin { to { transform: rotate(360deg); } }
.empty-tip { text-align: center; padding: 32px 16px; color: var(--text-tertiary); font-size: 14px; }
.saved-tip { font-size: 12px; color: #63c084; margin-top: 8px; }
.collapse-header { display: flex; justify-content: space-between; align-items: center; cursor: pointer; user-select: none; }
.collapse-arrow { font-size: 12px; color: var(--text-tertiary); transition: transform .2s; }
.collapsed .collapse-body { display: none; }
.collapsed .collapse-arrow { transform: rotate(-90deg); }
.collapse-body { margin-top: 14px; }
.input-row { display: flex; gap: 8px; }
.input-row textarea { flex: 1; }
`

export default function Home() {
  const [profile, setProfile] = useState({ role:'', biz:'', audience:'', impression:'', avoid:'' })
  const [styleMode, setStyleMode] = useState('self')
  const [styleSamples, setStyleSamples] = useState([])
  const [styleRefSamples, setStyleRefSamples] = useState([])
  const [styleLen, setStyleLen] = useState('30-60字，短平快')
  const [forbidden, setForbidden] = useState('')
  const [batchInput, setBatchInput] = useState('')
  const [refs, setRefs] = useState([])
  const [perRef, setPerRef] = useState(1)
  const [results, setResults] = useState([])
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [queue, setQueue] = useState([])
  const [genStatus, setGenStatus] = useState('')
  const [copiedCount, setCopiedCount] = useState(0)
  const [password, setPassword] = useState('')
  const [passwordOk, setPasswordOk] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [styleInput, setStyleInput] = useState('')
  const [styleRefInput, setStyleRefInput] = useState('')
  const [savedTips, setSavedTips] = useState({})
  const [collapsed, setCollapsed] = useState({ step1: false, step2: false })
  const resultsRef = useRef(null)

  useEffect(() => {
    try {
      const pw = localStorage.getItem('mw_password')
      if (pw) { setPassword(pw); setPasswordOk(true) }
      const pr = localStorage.getItem('mw_profile')
      if (pr) setProfile(JSON.parse(pr))
      const sc = localStorage.getItem('mw_style')
      if (sc) {
        const s = JSON.parse(sc)
        if (s.samples) setStyleSamples(s.samples)
        if (s.styleRefSamples) setStyleRefSamples(s.styleRefSamples)
        if (s.len) setStyleLen(s.len)
        if (s.forbidden) setForbidden(s.forbidden)
        if (s.styleMode) setStyleMode(s.styleMode)
      }
    } catch(e) {}
  }, [])

  function checkPassword() {
    if (!password.trim()) { setPasswordError('请输入密码'); return }
    // 先乐观放行，让 API 验证；本地也缓存
    localStorage.setItem('mw_password', password)
    setPasswordOk(true)
    setPasswordError('')
  }

  function showTip(key) {
    setSavedTips(t => ({ ...t, [key]: true }))
    setTimeout(() => setSavedTips(t => ({ ...t, [key]: false })), 2500)
  }

  function saveProfile() {
    localStorage.setItem('mw_profile', JSON.stringify(profile))
    showTip('profile')
    setCollapsed(c => ({ ...c, step1: true }))
  }

  function saveStyle() {
    localStorage.setItem('mw_style', JSON.stringify({ samples: styleSamples, styleRefSamples, len: styleLen, forbidden, styleMode }))
    showTip('style')
    setCollapsed(c => ({ ...c, step2: true }))
  }

  function parseBatch(raw) {
    if (!raw) return []
    let parts = []
    if (/\n---+\n|\n===+\n/.test(raw)) {
      parts = raw.split(/\n[-=]{2,}\n/).map(s => s.trim()).filter(Boolean)
    } else if (/^\d+[\.、\)]\s/m.test(raw)) {
      parts = raw.split(/\n(?=\d+[\.、\)]\s)/).map(s => s.replace(/^\d+[\.、\)]\s*/, '').trim()).filter(Boolean)
    } else {
      parts = raw.split(/\n{2,}/).map(s => s.trim()).filter(Boolean)
      if (parts.length <= 1) parts = [raw.trim()]
    }
    return parts.map(t => ({ text: t, selected: true }))
  }

  function buildPrompt(refText) {
    const lines = []
    if (profile.role || profile.biz) {
      lines.push('【我的身份背景】')
      if (profile.role) lines.push(`职业：${profile.role}`)
      if (profile.biz) lines.push(`业务：${profile.biz}`)
      if (profile.audience) lines.push(`目标客群：${profile.audience}`)
      if (profile.impression) lines.push(`希望传递的印象：${profile.impression}`)
      if (profile.avoid) lines.push(`要避免的形象：${profile.avoid}`)
    }
    lines.push('\n【语言风格】')
    lines.push(`长度偏好：${styleLen}`)
    if (styleSamples.length && (styleMode === 'self' || styleMode === 'both')) {
      lines.push('\n以下是我自己过去写过的朋友圈，请深度学习我的语气、句式、标点、emoji使用习惯：')
      styleSamples.forEach((s, i) => lines.push(`我的样本${i+1}：${s}`))
    }
    if (styleRefSamples.length && (styleMode === 'ref' || styleMode === 'both')) {
      lines.push('\n以下是我想模仿的风格参考，请分析其写作特征并融入生成结果：')
      styleRefSamples.forEach((s, i) => lines.push(`参考样本${i+1}：${s}`))
    }
    if (forbidden) lines.push(`\n禁止出现的词：${forbidden}`)
    lines.push(`\n【素材】\n${refText}`)
    lines.push(`\n【任务】\n根据上面的素材，结合我的身份背景和语言风格，生成${perRef}条朋友圈文案。\n要求：\n- 用我自己的视角和语气表达，不是复制素材\n- 去掉营销腔，真实自然\n- 每条之间用 --- 分隔\n- 只输出文案本身，不要编号，不要任何解释`)
    return lines.join('\n')
  }

  async function generateAll() {
    const parsed = parseBatch(batchInput)
    if (!parsed.length) { alert('请先粘贴你想写的素材内容'); return }
    const activeRefs = parsed.filter(r => r.selected)
    setRefs(parsed)
    setGenerating(true)
    setProgress(0)
    setGenStatus('')
    setQueue(activeRefs.map((_, i) => ({ i, status: 'waiting', text: '' })))

    const newResults = []
    for (let i = 0; i < activeRefs.length; i++) {
      setQueue(q => q.map((item, idx) => idx === i ? { ...item, status: 'loading' } : item))
      try {
        const resp = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: buildPrompt(activeRefs[i].text), password })
        })
        const data = await resp.json()
        if (resp.status === 401) { setPasswordOk(false); setPasswordError('密码错误，请重新输入'); throw new Error('密码错误') }
        if (data.error) throw new Error(data.error)
        const parts = data.text.split(/\n?---\n?/).map(s => s.trim()).filter(Boolean)
        parts.forEach(p => newResults.push({ text: p, refIndex: i + 1, copied: false }))
        setQueue(q => q.map((item, idx) => idx === i ? { ...item, status: 'done', count: parts.length } : item))
      } catch(e) {
        setQueue(q => q.map((item, idx) => idx === i ? { ...item, status: 'error', err: e.message } : item))
      }
      setProgress(Math.round((i + 1) / activeRefs.length * 100))
      setResults([...newResults])
    }

    setGenStatus(`完成！共生成 ${newResults.length} 条`)
    setGenerating(false)
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  function copyOne(i, text) {
    navigator.clipboard.writeText(text).then(() => {
      setResults(r => r.map((item, idx) => idx === i ? { ...item, copied: true } : item))
      setCopiedCount(c => c + 1)
    })
  }

  function copyAll() {
    const all = results.map(r => r.text).join('\n\n---\n\n')
    navigator.clipboard.writeText(all)
  }

  const lenOptions = ['30-60字，短平快', '60-120字，有一定展开', '120-200字，故事感强']
  const lenLabels = ['短（30-60字）', '中（60-120字）', '长（120-200字）']

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="container">
        <div className="header">
          <h1>朋友圈文案生成器</h1>
          <p>设定风格 · 导入素材 · 一键批量生成</p>
        </div>

        {!passwordOk && (
          <div className="card" style={{maxWidth: 360, margin: '60px auto'}}>
            <div className="card-title"><div className="step">🔒</div>请输入访问密码</div>
            <div className="row">
              <input
                type="password"
                placeholder="输入密码……"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') checkPassword() }}
                autoFocus
              />
              {passwordError && <div style={{fontSize:12,color:'#e05050',marginTop:6}}>{passwordError}</div>}
            </div>
            <button className="btn btn-primary" onClick={checkPassword}>确认</button>
          </div>
        )}

        {passwordOk && (<>

        {/* 步骤1：身份 */}
        <div className={`card ${collapsed.step1 ? 'collapsed' : ''}`}>
          <div className="collapse-header" onClick={() => setCollapsed(c => ({ ...c, step1: !c.step1 }))}>
            <div className="card-title" style={{ margin: 0 }}>
              <div className="step">1</div>
              我的身份背景
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)', fontWeight: 400 }}>（填一次，长期有效）</span>
            </div>
            <span className="collapse-arrow">▼</span>
          </div>
          <div className="collapse-body">
            {[
              ['职业 / 身份', 'role', '例如：自媒体博主、独立设计师、健身教练、摄影师…', false],
              ['我的业务', 'biz', '例如：做手工皮具、提供品牌设计服务、教人学习摄影构图……简单说清楚你在做什么', true],
              ['目标客群', 'audience', '例如：25-40岁、喜欢手工和生活美学的人；或者宝妈、职场新人……', false],
              ['希望传递的核心印象', 'impression', '例如：真实有温度、专业但不装、有自己的审美和态度……', true],
              ['要避免的形象', 'avoid', '例如：广告感太强、说教、假大空、过度励志……', false],
            ].map(([lbl, key, ph, isTA]) => (
              <div className="row" key={key}>
                <label>{lbl}</label>
                {isTA
                  ? <textarea rows={2} placeholder={ph} value={profile[key]} onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))} />
                  : <input type="text" placeholder={ph} value={profile[key]} onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))} />
                }
              </div>
            ))}
            <button className="btn btn-primary" onClick={saveProfile}>保存身份设定</button>
            {savedTips.profile && <div className="saved-tip">已保存 ✓</div>}
          </div>
        </div>

        {/* 步骤2：写作风格 */}
        <div className={`card ${collapsed.step2 ? 'collapsed' : ''}`}>
          <div className="collapse-header" onClick={() => setCollapsed(c => ({ ...c, step2: !c.step2 }))}>
            <div className="card-title" style={{ margin: 0 }}>
              <div className="step">2</div>
              写作风格
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)', fontWeight: 400 }}>（填一次，长期有效）</span>
            </div>
            <span className="collapse-arrow">▼</span>
          </div>
          <div className="collapse-body">
            <div className="row">
              <label>模仿谁的风格来写？</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                {['self','ref','both'].map((m, i) => (
                  <button key={m} className={`style-mode-btn ${styleMode === m ? 'active' : ''}`} onClick={() => setStyleMode(m)}>
                    {['模仿我自己','模仿别人','两者结合'][i]}
                  </button>
                ))}
              </div>
            </div>

            {(styleMode === 'self' || styleMode === 'both') && (
              <div className="row">
                <label>粘贴你过去写过的朋友圈（建议3条以上）</label>
                <div className="input-row">
                  <textarea rows={2} placeholder="粘贴你自己写过的、觉得风格对的朋友圈……" value={styleInput} onChange={e => setStyleInput(e.target.value)} />
                  <button className="btn btn-outline" style={{ alignSelf: 'flex-end', whiteSpace: 'nowrap' }} onClick={() => { if (styleInput.trim()) { setStyleSamples(s => [...s, styleInput.trim()]); setStyleInput('') } }}>添加</button>
                </div>
                <div className="hint">AI 会学习你的语气、句子长短、标点和 emoji 习惯</div>
                <div className="sample-list">
                  {styleSamples.map((s, i) => (
                    <div className="sample-item" key={i}>
                      <div className="sample-num">{i+1}</div>
                      <span style={{ flex: 1 }}>{s.slice(0, 100)}{s.length > 100 ? '…' : ''}</span>
                      <span className="sample-del" onClick={() => setStyleSamples(arr => arr.filter((_, idx) => idx !== i))}>×</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(styleMode === 'ref' || styleMode === 'both') && (
              <div className="row">
                <label>粘贴你想模仿的风格样本（建议3条以上）</label>
                <div className="input-row">
                  <textarea rows={2} placeholder="粘贴你喜欢的博主内容、某人写的文案、任何觉得风格对的文字……" value={styleRefInput} onChange={e => setStyleRefInput(e.target.value)} />
                  <button className="btn btn-outline" style={{ alignSelf: 'flex-end', whiteSpace: 'nowrap' }} onClick={() => { if (styleRefInput.trim()) { setStyleRefSamples(s => [...s, styleRefInput.trim()]); setStyleRefInput('') } }}>添加</button>
                </div>
                <div className="hint">AI 会分析这些内容的写作特征，用类似的风格来生成你的朋友圈</div>
                <div className="sample-list">
                  {styleRefSamples.map((s, i) => (
                    <div className="sample-item" key={i}>
                      <div className="sample-num">{i+1}</div>
                      <span style={{ flex: 1 }}>{s.slice(0, 100)}{s.length > 100 ? '…' : ''}</span>
                      <span className="sample-del" onClick={() => setStyleRefSamples(arr => arr.filter((_, idx) => idx !== i))}>×</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <hr className="divider" />
            <div className="row">
              <label>长度偏好</label>
              <div className="chips">
                {lenOptions.map((opt, i) => (
                  <button key={opt} className={`chip ${styleLen === opt ? 'selected' : ''}`} onClick={() => setStyleLen(opt)}>{lenLabels[i]}</button>
                ))}
              </div>
            </div>
            <div className="row">
              <label>禁止出现的词 / 元素</label>
              <input type="text" placeholder="例如：奥利给、yyds、干货满满……用逗号分隔" value={forbidden} onChange={e => setForbidden(e.target.value)} />
            </div>
            <button className="btn btn-primary" onClick={saveStyle}>保存风格设定</button>
            {savedTips.style && <div className="saved-tip">已保存 ✓</div>}
          </div>
        </div>

        {/* 步骤3：开始创作 */}
        <div className="card">
          <div className="card-title">
            <div className="step">3</div>
            开始创作今天的朋友圈吧
          </div>
          <div className="row">
            <label>粘贴你想写成朋友圈的素材</label>
            <textarea rows={8} value={batchInput} onChange={e => setBatchInput(e.target.value)} placeholder={`把你想写的内容粘贴进来，每条之间空一行。可以是：\n\n• 今天发生的事、一个想法、一句感悟\n• 一篇文章的摘要或链接内容\n• 产品/服务介绍、客户反馈\n• 任何你想表达但还没整理成文字的东西\n\n支持批量导入，一次可粘贴多条`} />
            <div className="hint">AI 会用你在步骤2设定的风格，把这些素材改写成朋友圈</div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <div className="chips">
              {[1,2,3].map(n => (
                <button key={n} className={`chip ${perRef === n ? 'selected' : ''}`} onClick={() => setPerRef(n)}>每条出{n}篇</button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" disabled={generating} onClick={generateAll}>
              {generating ? <><span className="spinner" />生成中…</> : '一键生成'}
            </button>
            <button className="btn btn-outline" onClick={() => { setBatchInput(''); setRefs([]); setQueue([]); setProgress(0); setGenStatus('') }}>清空</button>
            {genStatus && <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{genStatus}</span>}
          </div>

          {queue.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <div className="prog-bar"><div className="prog-fill" style={{ width: progress + '%' }} /></div>
              {queue.map((item, i) => (
                <div key={i} className={`queue-item ${item.status === 'done' ? 'done' : ''}`}>
                  {item.status === 'loading' && <span className="spinner" />}
                  {item.status === 'done' && <span style={{ color: '#63c084' }}>✓</span>}
                  {item.status === 'error' && <span style={{ color: '#e05050' }}>✗</span>}
                  {item.status === 'waiting' && <span style={{ width: 13, height: 13, display: 'inline-block' }} />}
                  <span>
                    素材 {item.i + 1}：
                    {item.status === 'waiting' && '等待中…'}
                    {item.status === 'loading' && '生成中…'}
                    {item.status === 'done' && `生成 ${item.count} 条`}
                    {item.status === 'error' && `失败 — ${item.err}`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 步骤4：生成结果 */}
        {results.length > 0 && (
          <div className="card" ref={resultsRef}>
            <div className="card-title">
              <div className="step">4</div>
              生成结果
            </div>
            <div className="stats">
              <div className="stat-card"><div className="stat-num">{results.length}</div><div className="stat-lbl">总条数</div></div>
              <div className="stat-card"><div className="stat-num">{results.filter(r => r.copied).length}</div><div className="stat-lbl">已复制</div></div>
              <div className="stat-card"><div className="stat-num">{new Set(results.map(r => r.refIndex)).size}</div><div className="stat-lbl">来自素材数</div></div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <button className="btn btn-outline btn-sm" onClick={copyAll}>复制全部</button>
              <button className="btn btn-outline btn-sm" onClick={() => { setResults([]); setCopiedCount(0) }}>清空结果</button>
            </div>
            {results.map((r, i) => (
              <div className="result-card" key={i}>
                <div className="result-meta">
                  <span>来自素材 {r.refIndex}</span>
                  <span>{r.text.length} 字</span>
                </div>
                <textarea
                  className="result-textarea"
                  rows={Math.max(2, Math.ceil(r.text.length / 24))}
                  defaultValue={r.text}
                  onChange={e => setResults(arr => arr.map((item, idx) => idx === i ? { ...item, text: e.target.value } : item))}
                />
                <div className="result-actions">
                  <button className="btn btn-outline btn-sm" onClick={() => copyOne(i, r.text)}>{r.copied ? '已复制 ✓' : '复制'}</button>
                  <button className="btn btn-outline btn-sm" onClick={() => setResults(arr => arr.filter((_, idx) => idx !== i))}>删除</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
    )}
      </div>
    </>
  )
}
