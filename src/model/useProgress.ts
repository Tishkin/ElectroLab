import { useEffect, useState } from 'react';
import { lessons, examQuestions } from '../data/course';
import { fresh, parseProgress, STORAGE_KEY, type Progress } from './progress';
export const rules=lessons.map(l=>({checkCount:l.check.length,questionCount:l.qs.length}));
function load(){try{const raw=localStorage.getItem(STORAGE_KEY);return {progress:raw?parseProgress(JSON.parse(raw),rules,examQuestions.length):fresh(),ok:true}}catch{return {progress:fresh(),ok:false}}}
export function useProgress(){const [initial]=useState(load);const [progress,setProgress]=useState<Progress>(initial.progress);const [storageOK,setStorageOK]=useState(initial.ok);useEffect(()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));setStorageOK(true)}catch{setStorageOK(false)}},[progress]);return {progress,setProgress,storageOK};}
export function exportProgress(progress:Progress){const url=URL.createObjectURL(new Blob([JSON.stringify(progress,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='electrolab-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
