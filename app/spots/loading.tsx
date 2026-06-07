// app/spots/loading.tsx — spatial skeleton matching 3-col layout
export default function SpotsLoading() {
  const shimmer: React.CSSProperties = {
    background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.05) 50%,transparent 100%)',
    animation: 'shimmer 1.6s infinite',
    position: 'absolute', inset: 0,
  };
  const box = (w: string, h: string, r = 6, extra: React.CSSProperties = {}): React.CSSProperties => ({
    width: w, height: h, borderRadius: r, background: 'rgba(255,255,255,0.07)',
    position: 'relative', overflow: 'hidden', flexShrink: 0, ...extra,
  });

  return (
    <div style={{ minHeight: '100vh', background: '#1f1f1f', fontFamily: 'system-ui,sans-serif' }}>
      <style>{`@keyframes shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}`}</style>

      {/* Hero */}
      <div style={{ padding:'calc(64px + 3rem) 10% 2rem', background:'#101211', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ ...box('140px','12px',99), marginBottom:10 }}><div style={shimmer}/></div>
        <div style={{ ...box('300px','38px',8) }}><div style={shimmer}/></div>
      </div>

      {/* Toolbar */}
      <div style={{ background:'rgba(16,18,17,0.92)', borderBottom:'1px solid rgba(255,255,255,0.06)', padding:'0.625rem 10%' }}>
        <div style={{ display:'flex', gap:12, alignItems:'center' }}>
          <div style={{ ...box('340px','36px',99) }}><div style={shimmer}/></div>
          <div style={{ ...box('140px','36px',99) }}><div style={shimmer}/></div>
          <div style={{ ...box('60px','14px',4), marginLeft:'auto' }}><div style={shimmer}/></div>
        </div>
      </div>

      {/* 3-col */}
      <div style={{ display:'grid', gridTemplateColumns:'240px 1fr 1fr', minHeight:'calc(100vh - 64px - 120px)' }}>

        {/* Sidebar skeleton */}
        <div style={{ background:'#101211', borderRight:'1px solid rgba(255,255,255,0.06)', padding:'1rem' }}>
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            <div style={{ ...box('100%','38px',12) }}><div style={shimmer}/></div>
            {[['60px',4],['100px',1],['100px',1],['60px',3],['60px',4]].map(([pw,pc],gi) => (
              <div key={gi} style={{ display:'flex', flexDirection:'column', gap:8 }}>
                <div style={{ ...box(pw as string,'10px',4) }}><div style={shimmer}/></div>
                <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                  {Array.from({length:pc as number},(_,i) => (
                    <div key={i} style={{ ...box(`${52+i*10}px`,'26px',99) }}><div style={shimmer}/></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* List skeleton */}
        <div style={{ padding:'1rem 0.75rem', display:'flex', flexDirection:'column', gap:10 }} role="status" aria-label="Loading spots…">
          {Array.from({length:5},(_,i) => (
            <div key={i} style={{ display:'flex', gap:14, padding:14, borderRadius:16, background:'rgba(16,18,17,0.5)', border:'1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ ...box('140px','105px',12), aspectRatio:'4/3' }}><div style={shimmer}/></div>
              <div style={{ flex:1, display:'flex', flexDirection:'column', gap:8 }}>
                <div style={{ display:'flex', justifyContent:'space-between', gap:8 }}>
                  <div style={{ ...box('55%','18px',6) }}><div style={shimmer}/></div>
                  <div style={{ ...box('50px','14px',6) }}><div style={shimmer}/></div>
                </div>
                <div style={{ ...box('40%','13px',6) }}><div style={shimmer}/></div>
                <div style={{ ...box('90%','13px',6) }}><div style={shimmer}/></div>
                <div style={{ ...box('75%','13px',6) }}><div style={shimmer}/></div>
                <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginTop:4 }}>
                  {[58,72,60,52].map((w,ci) => (
                    <div key={ci} style={{ ...box(`${w}px`,'22px',99) }}><div style={shimmer}/></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map skeleton */}
        <div style={{ background:'#101211', display:'flex', alignItems:'center', justifyContent:'center', position:'sticky', top:'calc(64px + 53px)', height:'calc(100vh - 64px - 53px)' }}>
          <div style={{ textAlign:'center', color:'#555', fontSize:13 }}>
            <div style={{ width:28, height:28, border:'2px solid #3f6f63', borderTopColor:'#3faf95', borderRadius:'50%', animation:'spin 0.8s linear infinite', margin:'0 auto 8px' }}/>
            Loading map…
          </div>
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      </div>
    </div>
  );
}
