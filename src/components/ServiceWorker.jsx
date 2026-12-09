"use client";

import { useEffect } from "react";

export default function ServiceWorker() {

    useEffect(() => {

        if ("serviceWorker" in navigator) {

            navigator.serviceWorker.register("/sw.js")
                .then(() => {
                    console.log("Service Worker registrado");
                })
                .catch(error => {
                    console.error("Error en Service Worker:", error);
                });

        }

    }, []);

    return null;
}