import React from 'react';
import './header.css';

export default function Header() {
    // Simulando os dados que vinham do PHP
    const usuario = {
        primeiroNome: 'Vitor',
        previlegio: 4, // 1: Morador, 2: Síndico, 3: Func, 4: Admin
        apto: '101',
        bloco: 'A'
    };

    const sinoCount = 2; // Simulando notificações

    const getRoleLabel = (prev) => {
        const perfis = { 1: 'Morador(a)', 2: 'Síndico(a)', 3: 'Funcionário(a)', 4: 'Admin' };
        return perfis[prev] || 'Morador';
    };

    return (
        <header className="df-topbar">
            <div className="df-topbar-inner">
                <a href="/painel" className="df-topbar-home" aria-label="Ir para o Painel">
                    <img src="/assets/img/logo_icon.png" alt="DomusFlow" className="df-topbar-home-logo" />
                    <span className="df-topbar-home-label">Painel</span>
                </a>

                <span className="df-topbar-title">Painel</span>

                <div className="df-topbar-user">
                    {/* Sino de Ocorrências */}
                    <a href="/avisos" className="oc-sino" title="Avisos" aria-label="Avisos">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                        {sinoCount > 0 && (
                            <span className="oc-sino-badge">{sinoCount > 9 ? '9+' : sinoCount}</span>
                        )}
                    </a>

                    <div className="df-topbar-userinfo">
                        <div className="df-topbar-name-row">
                            <span className={`df-topbar-role df-topbar-role--${usuario.previlegio}`}>
                                {getRoleLabel(usuario.previlegio)}
                            </span>
                            <span className="df-topbar-name">{usuario.primeiroNome}</span>
                        </div>
                        {(usuario.apto || usuario.bloco) && (
                            <span className="df-topbar-apto">
                                {usuario.bloco && `Bl. ${usuario.bloco} `}
                                {usuario.apto && `Ap. ${usuario.apto}`}
                            </span>
                        )}
                    </div>

                    <a href="/logout" className="df-topbar-logout" aria-label="Sair">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        <span className="df-topbar-logout-label">Sair</span>
                    </a>
                </div>
            </div>
        </header>
    );
}