import Link from 'next/link'
import React from 'react'

const Header = () => {
    return (
        <>
            <header className="header">
                <nav className="navbar navbar-fixed">
                    <article className="navbar-layout">
                        <section className="navbar-main">
                            <ul className="navbar-list">
                                <Link href='/'><li className="navbar-link style-uppercase"><a>About Us</a></li></Link>
                                <Link href='/'><li className="navbar-link style-uppercase"><a>Our Services</a></li></Link>
                                {/* <Link href='/'><li className="navbar-link style-uppercase">Portfolio</li></Link>
                                <Link href='/'><li className="navbar-link style-uppercase">Contacts</li></Link> */}
                            </ul>
                        </section>
                    </article>
                </nav>

                <nav className="navbar navbar-fixed nav2">
                    <article className="navbar-layout">
                        <section className="navbar-main">
                            <ul className="navbar-list">
                                <Link href='/'><li className="navbar-link style-uppercase"><a>About Us</a></li></Link>
                                <Link href="/"><li className="navbar-link style-uppercase"><a>Our Services</a></li></Link>
                                {/* <Link href='/'><li className="navbar-link style-uppercase">Portfolio</li></Link>
                                <Link href='/'><li className="navbar-link style-uppercase">Contacts</li></Link> */}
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