export const styles = {
    page: {
        padding: '40px 34px',
        maxWidth: '1440px',
        margin: '0 auto',
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        background: 'radial-gradient(circle at 0% 0%, #f4f7ff 0%, #f8fafc 50%, #eff6ff 100%)',
        minHeight: '100vh',
        color: '#0f172a',
        WebkitFontSmoothing: 'antialiased'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '32px',
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(248, 250, 252, 0.8) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '24px',
        padding: '24px 36px',
        boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.6)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    },
    appTitle: { 
        margin: 0, 
        fontSize: '32px', 
        color: '#0f172a', 
        fontWeight: '800',
        letterSpacing: '-0.025em',
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
    },
    welcomeText: { 
        margin: '6px 0 0 0', 
        color: '#64748b', 
        fontSize: '15px',
        fontWeight: '500'
    },
    logoutButton: {
        padding: '12px 24px',
        borderRadius: '14px',
        border: '1px solid #fee2e2',
        color: '#dc2626',
        background: '#ffffff',
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 4px 12px rgba(220, 38, 38, 0.03)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        // Interactive pseudo behavior handled inline via structural mapping triggers:
        ':hover': {
            background: '#fef2f2',
            borderColor: '#fca5a5',
            transform: 'translateY(-1px)',
            boxShadow: '0 8px 20px rgba(220, 38, 38, 0.08)'
        }
    },
    tabContainer: { 
        display: 'flex', 
        gap: '12px', 
        marginBottom: '32px', 
        flexWrap: 'wrap',
        background: 'rgba(15, 23, 42, 0.03)',
        padding: '6px',
        borderRadius: '16px',
        width: 'max-content'
    },
    activeTab: {
        padding: '10px 20px',
        border: 'none',
        background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
        color: '#fff',
        borderRadius: '12px',
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'pointer',
        boxShadow: '0 10px 20px -4px rgba(79, 70, 229, 0.28)',
        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: 'scale(1)'
    },
    inactiveTab: {
        padding: '10px 20px',
        border: 'none',
        background: 'transparent',
        color: '#64748b',
        borderRadius: '12px',
        fontWeight: '600',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        ':hover': {
            color: '#0f172a',
            background: 'rgba(255, 255, 255, 0.6)'
        }
    },
    adminPanel: {
        padding: '32px',
        borderRadius: '24px',
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        marginBottom: '32px',
        boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.04)'
    },
    panelTitle: { 
        margin: '0 0 20px 0', 
        color: '#0f172a', 
        fontSize: '22px', 
        fontWeight: '800',
        letterSpacing: '-0.02em'
    },
    adminForm: { 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '20px' 
    },
    input: {
        padding: '14px 16px',
        borderRadius: '12px',
        border: '1px solid #cbd5e1',
        fontSize: '14px',
        fontWeight: '500',
        backgroundColor: '#f8fafc',
        color: '#0f172a',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: 'inset 0 2px 4px rgba(15, 23, 42, 0.01)',
        outline: 'none',
        ':focus': {
            backgroundColor: '#ffffff',
            borderColor: '#2563eb',
            boxShadow: '0 0 0 4px rgba(37, 99, 235, 0.12), inset 0 2px 4px rgba(15, 23, 42, 0.01)'
        }
    },
    createButton: {
        padding: '14px',
        border: 'none',
        background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
        color: '#fff',
        borderRadius: '12px',
        fontWeight: '700',
        fontSize: '15px',
        cursor: 'pointer',
        gridColumn: '1 / -1',
        boxShadow: '0 10px 25px -5px rgba(5, 150, 105, 0.3)',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        ':hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 14px 30px -5px rgba(5, 150, 105, 0.4)'
        }
    },
    filterContainer: { 
        marginBottom: '32px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '16px' 
    },
    searchBar: {
        padding: '16px 20px',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        fontSize: '15px',
        fontWeight: '500',
        width: '100%',
        boxSizing: 'border-box',
        boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.02)',
        background: '#ffffff',
        transition: 'all 0.2s ease',
        outline: 'none',
        ':focus': {
            borderColor: '#2563eb',
            boxShadow: '0 12px 30px -4px rgba(37, 99, 235, 0.08)'
        }
    },
    categoryPills: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
    activePill: {
        padding: '8px 18px',
        borderRadius: '999px',
        border: 'none',
        background: '#0f172a',
        color: '#fff',
        fontWeight: '700',
        cursor: 'pointer',
        fontSize: '13px',
        boxShadow: '0 8px 16px -4px rgba(15, 23, 42, 0.2)',
        transition: 'all 0.2s ease'
    },
    inactivePill: {
        padding: '8px 18px',
        borderRadius: '999px',
        border: '1px solid #e2e8f0',
        backgroundColor: '#fff',
        color: '#64748b',
        fontWeight: '600',
        cursor: 'pointer',
        fontSize: '13px',
        transition: 'all 0.2s ease',
        ':hover': {
            borderColor: '#cbd5e1',
            color: '#0f172a',
            background: '#f8fafc'
        }
    },
    categoryTag: {
        backgroundColor: '#e0e7ff',
        color: '#4338ca',
        padding: '6px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: '700',
        letterSpacing: '0.025em'
    },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '28px' },
    card: {
        padding: '28px',
        borderRadius: '24px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 10px 30px -10px rgba(15, 23, 42, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#ffffff',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        ':hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 30px 60px -15px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.02)',
            borderColor: '#cbd5e1'
        }
    },
    ticketCard: {
        padding: '28px',
        borderRadius: '24px',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        border: '1px solid #e2e8f0',
        borderLeft: '6px solid #2563eb',
        boxShadow: '0 12px 30px -10px rgba(37, 99, 235, 0.06)',
        position: 'relative',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        ':hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 20px 40px -10px rgba(37, 99, 235, 0.12)'
        }
    },
    ticketBadge: {
        position: 'absolute',
        top: '18px',
        right: '18px',
        backgroundColor: '#dbeafe',
        color: '#1d4ed8',
        padding: '5px 12px',
        borderRadius: '999px',
        fontSize: '11px',
        fontWeight: '800',
        letterSpacing: '0.05em'
    },
    desc: { color: '#64748b', fontSize: '14px', lineHeight: '1.6', margin: '14px 0' },
    detail: { 
        margin: '8px 0', 
        fontSize: '14px', 
        color: '#334155',
        fontWeight: '500',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
    },
    actionRow: { marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #f1f5f9' },
    actionButton: {
        width: '100%',
        padding: '14px',
        border: 'none',
        background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
        color: '#fff',
        borderRadius: '12px',
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 8px 20px -4px rgba(37, 99, 235, 0.25)',
        ':hover': {
            boxShadow: '0 12px 24px -4px rgba(37, 99, 235, 0.35)',
            transform: 'translateY(-1px)'
        }
    },
    deleteButton: {
        width: '100%',
        padding: '14px',
        border: 'none',
        background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
        color: '#fff',
        borderRadius: '12px',
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 8px 20px -4px rgba(220, 38, 38, 0.25)',
        ':hover': {
            boxShadow: '0 12px 24px -4px rgba(220, 38, 38, 0.35)',
            transform: 'translateY(-1px)'
        }
    },
    empty: { textAlign: 'center', gridColumn: '1 / -1', color: '#94a3b8', marginTop: '40px', fontWeight: '500' },
    errorText: { color: '#ef4444', fontSize: '14px', marginBottom: '12px', fontWeight: '600' },
    codeContainer: {
        marginTop: '18px',
        backgroundColor: '#f8fafc',
        padding: '12px 16px',
        borderRadius: '12px',
        border: '1px dashed #cbd5e1',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#ffffff'
    },
    codeLabel: { fontSize: '11px', fontWeight: '700', color: '#94a3b8', letterSpacing: '0.05em' },
    codeValue: { fontFamily: 'Menlo, Monaco, Consolas, monospace', fontSize: '15px', color: '#2563eb', fontWeight: '700' },
    waitlistContainer: { display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'center' },
    soldOutText: { color: '#ef4444', fontWeight: '700', fontSize: '14px', letterSpacing: '-0.01em' },
    waitlistButtonRow: { display: 'flex', gap: '10px' },
    waitlistJoinButton: {
        flex: 1,
        padding: '12px',
        border: 'none',
        background: 'linear-gradient(135deg, #ea580c 0%, #f97316 100%)',
        color: '#ffffff',
        borderRadius: '12px',
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 4px 14px rgba(234, 88, 12, 0.15)',
        ':hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 8px 20px rgba(234, 88, 12, 0.25)'
        }
    },
    waitlistLeaveButton: {
        flex: 1,
        padding: '12px',
        border: 'none',
        background: 'linear-gradient(135deg, #475569 0%, #64748b 100%)',
        color: '#fff',
        borderRadius: '12px',
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        ':hover': {
            background: '#334155'
        }
    },
    disabledBookedButton: {
        width: '100%',
        padding: '12px',
        border: 'none',
        background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
        color: '#15803d',
        borderRadius: '12px',
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'not-allowed',
        textAlign: 'center',
        border: '1px solid #bbf7d0'
    },
    cancelTicketButton: {
        width: '100%',
        marginTop: '16px',
        padding: '11px',
        border: '1px solid #fee2e2',
        backgroundColor: '#ffffff',
        color: '#ef4444',
        borderRadius: '12px',
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        textAlign: 'center',
        ':hover': {
            background: '#fef2f2',
            borderColor: '#fca5a5'
        }
    },
    rosterContainer: { 
        marginTop: '24px', 
        backgroundColor: '#ffffff', 
        padding: '32px', 
        borderRadius: '24px', 
        border: '1px solid #e2e8f0', 
        boxShadow: '0 20px 45px -10px rgba(15, 23, 42, 0.04)' 
    },
    rosterHeader: { 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '24px' 
    },
    rosterTitle: { 
        margin: 0, 
        color: '#0f172a', 
        fontSize: '22px', 
        fontWeight: '800',
        letterSpacing: '-0.02em'
    },
    tableWrapper: { 
        overflowX: 'auto', 
        marginTop: '12px',
        borderRadius: '16px',
        border: '1px solid #e2e8f0'
    },
    table: { 
        width: '100%', 
        borderCollapse: 'collapse', 
        textAlign: 'left', 
        fontSize: '14px' 
    },
    th: { 
        backgroundColor: '#f8fafc', 
        color: '#475569', 
        padding: '16px 20px', 
        fontWeight: '700', 
        borderBottom: '2px solid #e2e8f0',
        fontSize: '13px',
        letterSpacing: '0.03em',
        textTransform: 'uppercase'
    },
    td: { 
        padding: '16px 20px', 
        borderBottom: '1px solid #f1f5f9', 
        color: '#334155',
        transition: 'background-color 0.2s ease'
    },
    rowEven: { backgroundColor: '#fdfefe' },
    badgeDefault: { 
        backgroundColor: '#e0e7ff', 
        color: '#4338ca', 
        padding: '4px 12px', 
        borderRadius: '999px', 
        fontSize: '12px', 
        fontWeight: '700' 
    }
};