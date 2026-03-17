import React, { useState, useEffect } from "react"

const UPDATE_CYCLE = 1000

const KEY_LOCALE = 'KEY_LOCALE'

enum Locale {
  US = 'en-US',
  JA = 'ja-JP',
}

const getLocaleFromString = (text: string) => {
    switch (text) {
        case Locale.US:
            return Locale.US
        case Locale.JA:
            return Locale.JA
        default:
            return Locale.US
    }
}

export const Clock = () => {
    const [timestamp, setTimestamp] = useState(new Date())
    const [locale, setLocale] = useState(Locale.US)

    // タイマーをセットするための副作用
    useEffect(() => {
        const timer = setInterval(() => {
            setTimestamp(new Date())            
        }, UPDATE_CYCLE)
        
        return () => {
            clearInterval(timer)
        }
    }, [])

    // localstorageから値を読み込むための副作用
    useEffect(() => {
        const savedLocale = localStorage.getItem(KEY_LOCALE)
        if (savedLocale) {
            setLocale(getLocaleFromString(savedLocale))
        }
    }, [])

    // localeが変化したときに、localstorageに値を保存するための副作用
    useEffect(() => {
        localStorage.setItem(KEY_LOCALE, locale)
    }, [locale])

    return (
        <div>
            <span id="current-time-label">現在時刻</span>
            <span>:{timestamp.toLocaleTimeString(locale)}</span>
            <select
                value={locale}
                onChange={(e) => setLocale(getLocaleFromString(e.target.value))}>
                <option value={Locale.US}>en-US</option>
                <option value={Locale.JA}>ja-JP</option>
            </select>
        </div>
    )
}

