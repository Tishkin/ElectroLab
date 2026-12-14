import {useState,useId} from 'react';
import type {Question} from '../data/course';
import {grade} from '../model/progress';
export function Quiz({questions,onGrade,exam=false}:{questions:Question[];onGrade:(n:number)=>void;exam?:boolean}){
 const id=useId();const [answers,setAnswers]=useState<Record<number,number>>({});const [result,setResult]=useState<number|null>(null);const [message,setMessage]=useState('');
 const submit=()=>{const n=grade(answers,questions.map(q=>q[2]));if(n===null){setMessage('Ответь на все вопросы.');return}setResult(n);onGrade(n);setMessage(exam?`${n}/${questions.length} — ${n>=15?'теоретический экзамен сдан':'повтори темы с ошибками'}.`:`Результат: ${n}/${questions.length}. ${n===questions.length?'Отлично!':'Изучи объяснения и попробуй снова.'}`)};
 return <div className="panel"><p className="muted">Выбери один ответ на каждый вопрос.</p>{questions.map((q,i)=><fieldset className="question" key={i}><legend><b>{i+1}. {q[0]}</b></legend>{q[1].map((o,j)=><label className={`option ${result!==null?(j===q[2]?'right':answers[i]===j?'wrong':''):''}`} key={j}><input type="radio" name={`${id}-${i}`} checked={answers[i]===j} onChange={()=>{setAnswers(a=>({...a,[i]:j}));setResult(null);setMessage('')}}/>{o}</label>)}{result!==null&&<div className="feedback">{answers[i]===q[2]?'Верно. ':'Неверно. '}{q[3]}</div>}</fieldset>)}<button className="primary" onClick={submit}>{exam?'Завершить экзамен':'Проверить ответы'}</button><p aria-live="polite" className="muted">{message}</p></div>
}
