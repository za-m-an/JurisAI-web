"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoadingScreen from "@/components/loading-screen";
// Language choice hidden until Bangla support ships. Stored preference data is untouched, English is the interface language.
export default function LanguageSettingsPage(){const router=useRouter();useEffect(()=>{router.replace("/settings")},[router]);return <LoadingScreen label="Preparing your settings" />;}
