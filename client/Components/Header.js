import Link from 'next/link'
import React from 'react'

const Header = ({ }) => {
    return (
        <>
            <header className="header">
                <nav className="navbar navbar-fixed">
                    <article className="navbar-layout">
                        <section className="navbar-main">
                            <ul className="navbar-list">
                                <Link href='/search' legacyBehavior><li className="navbar-link style-uppercase"><a>Book Flight</a></li></Link>
                                <Link href='/boarding' legacyBehavior><li className="navbar-link style-uppercase"><a>Check-In</a></li></Link>
                                <Link href='/auth/login' legacyBehavior><li className="navbar-link style-uppercase"><a>Login</a></li></Link>
                            </ul>
                        </section>
                    </article>
                </nav>

                <nav className="navbar navbar-fixed nav2">
                    <article className="navbar-layout">
                        <section className="navbar-main">
                            <ul className="navbar-list">
                                <Link href='/search' legacyBehavior><li className="navbar-link style-uppercase"><a>Book Flight</a></li></Link>
                                <Link href='/boarding' legacyBehavior><li className="navbar-link style-uppercase"><a>Check-In</a></li></Link>
                                <Link href='/auth/login' legacyBehavior><li className="navbar-link style-uppercase"><a>Login</a></li></Link>
                            </ul>
                        </section>
                        <section className="navbar-foot">
                            <a className="icon-btn navbar-menu">
                                <i className="mi icons">menu</i>
                            </a>
                        </section>
                    </article>
                </nav>
            </header>
        </>
    )
}

export default Header