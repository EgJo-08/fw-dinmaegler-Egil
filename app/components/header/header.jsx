"use client";

import "./header.css"
import Link from "next/link"
import Image from "next/image"
import { useSyncExternalStore } from "react"
import { AUTH_CHANGE_EVENT, notifyAuthChange } from "../../lib/auth"
import headerPhone from "../../../images/header-phone.png"
import headerPlane from "../../../images/header-plane.png"
import userIcon from "../../../images/user-icon.png"
import dinMaeglerImage from "../../../images/din-maegler.jpg"

function subscribeToAuthChanges(callback) {
   window.addEventListener(AUTH_CHANGE_EVENT, callback)
   return () => window.removeEventListener(AUTH_CHANGE_EVENT, callback)
}

function getIsLoggedIn() {
   return Boolean(sessionStorage.getItem("authToken"))
}

function getServerIsLoggedIn() {
   return false
}

export default function Header() {
   const isLoggedIn = useSyncExternalStore(
      subscribeToAuthChanges,
      getIsLoggedIn,
      getServerIsLoggedIn
   )

   function handleLogout() {
      sessionStorage.removeItem("authToken")
      notifyAuthChange()
   }

   return (
      <article className="header-article">
         <article className="top-header">
            <div className="top-info">
               <div className="header-mail">
                  <Image src={headerPlane} alt="paper airplane" />
                  <p>4000@dinmaegler.com</p>
               </div>
               <div className="header-number">
                  <Image src={headerPhone} alt="phone" />
                  <p>+45 7070 4000</p>
               </div>
            </div>
            <div className="header-login">
               <Link
                  href="/login"
                  onClick={isLoggedIn ? handleLogout : undefined}
               >
                  <Image src={userIcon} alt="person" />
                  <p>{isLoggedIn ? "Log ud" : "Log ind"}</p>
               </Link>
            </div>
         </article>
         <article className="bottom-header">
            <h3>
               <Image src={dinMaeglerImage} alt="logo" />
               <p>Din Mægler</p>
            </h3>
            <ul>
               <Link href="/salg">
               <li>Boliger til salg </li>
            </Link>
            <Link href="/maeglere">
               <li>Mæglere</li>
            </Link>
            <Link href="/favoriter">
               <li>Mine favoritter</li>
            </Link>
            <Link href="/kontakt">
               <li>Kontakt os</li>
            </Link>
            </ul>
         </article>
      </article>

   )
}