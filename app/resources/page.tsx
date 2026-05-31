"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import React from "react";
import { DownloadSimple } from "@phosphor-icons/react";
import {
  E,
  cardIn,
  stagger,
  PageShell,
  PageHeader,
} from "../_components/site";

// =============================================================================
// FILTERS
// =============================================================================

type Filter = "All" | "Anxiety" | "Self-Care" | "Mental Health" | "Emotions" | "Wellness" | "Activity";
const FILTERS: Filter[] = ["All", "Anxiety", "Self-Care", "Mental Health", "Emotions", "Wellness", "Activity"];

// =============================================================================
// THUMBNAIL SVGs
// =============================================================================

function Thumb5431() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1"/>
          <stop offset="100%" stopColor="#4338CA"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g1)"/>
      {[130,105,80,55,30].map((r,i)=>(
        <circle key={i} cx="200" cy="160" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
      ))}
      <text x="200" y="88" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="sans-serif" letterSpacing="4" fontWeight="600">GROUNDING TECHNIQUE</text>
      <text x="200" y="150" textAnchor="middle" fill="white" fontSize="58" fontFamily="sans-serif" fontWeight="800" letterSpacing="-2">5·4·3·2·1</text>
      <text x="200" y="180" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="12" fontFamily="sans-serif">Sense · Ground · Return</text>
      <text x="22" y="280" fill="rgba(255,255,255,0.4)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbAnxiety() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6"/>
          <stop offset="100%" stopColor="#5B21B6"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g2)"/>
      {[0,1,2,3,4,5].map(i=>(
        <line key={i} x1="40" y1={90+i*22} x2="360" y2={90+i*22} stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
      ))}
      <rect x="40" y="55" width="320" height="180" rx="8" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
      <rect x="55" y="68" width="6" height="6" rx="1" fill="rgba(255,255,255,0.5)"/>
      <text x="70" y="76" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="sans-serif" letterSpacing="3">ANXIETY</text>
      <text x="55" y="108" fill="white" fontSize="32" fontFamily="sans-serif" fontWeight="800">Anxiety</text>
      <text x="55" y="134" fill="white" fontSize="32" fontFamily="sans-serif" fontWeight="800">Workbook</text>
      <text x="55" y="158" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="sans-serif">Understand · Reframe · Manage</text>
      {[0,1,2].map(i=>(
        <g key={i}>
          <rect x="55" y={178+i*18} width="10" height="10" rx="2" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2"/>
          <line x1="72" y1={184+i*18} x2={130+i*20} y2={184+i*18} stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
        </g>
      ))}
      <text x="22" y="280" fill="rgba(255,255,255,0.4)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbCognitive() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9"/>
          <stop offset="100%" stopColor="#0369A1"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g3)"/>
      <ellipse cx="200" cy="130" rx="90" ry="75" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
      <ellipse cx="200" cy="100" rx="60" ry="45" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
      <line x1="200" y1="205" x2="200" y2="225" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
      <rect x="185" y="225" width="30" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>
      <text x="200" y="115" textAnchor="middle" fill="white" fontSize="22" fontFamily="sans-serif" fontWeight="800">Cognitive</text>
      <text x="200" y="138" textAnchor="middle" fill="white" fontSize="22" fontFamily="sans-serif" fontWeight="800">Distortions</text>
      <text x="200" y="52" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="sans-serif" letterSpacing="3">IDENTIFY & REFRAME</text>
      {["All-or-nothing","Catastrophising","Mind reading","Filtering","Personalising"].map((t,i)=>(
        <text key={i} x={i%2===0?60:240} y={245+Math.floor(i/2)*18} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="sans-serif">• {t}</text>
      ))}
      <text x="22" y="286" fill="rgba(255,255,255,0.4)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbDepression() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14B8A6"/>
          <stop offset="100%" stopColor="#0F766E"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g4)"/>
      {[0,1,2,3,4,5,6,7].map(i=>(
        <line key={i} x1="200" y1="150" x2={200+110*Math.cos(i*Math.PI/4)} y2={150+110*Math.sin(i*Math.PI/4)} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
      ))}
      <circle cx="200" cy="150" r="55" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
      <circle cx="200" cy="150" r="30" fill="rgba(255,255,255,0.15)"/>
      <text x="200" y="55" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="sans-serif" letterSpacing="3">SELF-HELP GUIDE</text>
      <text x="200" y="228" textAnchor="middle" fill="white" fontSize="24" fontFamily="sans-serif" fontWeight="800">Depression</text>
      <text x="200" y="254" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="12" fontFamily="sans-serif">Gentle strategies for low days</text>
      <text x="22" y="286" fill="rgba(255,255,255,0.4)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbEmotion() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g5" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F43F5E"/>
          <stop offset="100%" stopColor="#BE123C"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g5)"/>
      {[["😌","Calm",80,100],["😢","Sad",180,80],["😡","Angry",280,100],["😰","Anxious",300,180],["😊","Happy",80,200],["😶","Numb",190,210]].map(([e,l,x,y],i)=>(
        <g key={i}>
          <circle cx={Number(x)} cy={Number(y)} r="28" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
          <text x={Number(x)} y={Number(y)+6} textAnchor="middle" fontSize="18">{e}</text>
        </g>
      ))}
      <text x="200" y="38" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="sans-serif" letterSpacing="3">REGULATION WORKSHEET</text>
      <text x="200" y="268" textAnchor="middle" fill="white" fontSize="18" fontFamily="sans-serif" fontWeight="800">Emotion Regulation</text>
      <text x="22" y="286" fill="rgba(255,255,255,0.4)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbChecklist() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g6" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EC4899"/>
          <stop offset="100%" stopColor="#9D174D"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g6)"/>
      <rect x="50" y="50" width="300" height="200" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
      <text x="200" y="80" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="sans-serif" letterSpacing="3">MENTAL HEALTH</text>
      <text x="200" y="100" textAnchor="middle" fill="white" fontSize="18" fontFamily="sans-serif" fontWeight="800">Self-Care Checklist</text>
      {[["Body","Exercise · Hydrate · Sleep"],["Mind","Journal · Meditate · Breathe"],["Social","Connect · Share · Ask for help"],["Rest","Unplug · Rest · Create"]].map(([cat,items],i)=>(
        <g key={i}>
          <rect x="70" y={120+i*34} width="12" height="12" rx="3" fill="rgba(255,255,255,i<2?0.6:0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
          {i<2 && <path d={`M${73} ${126+i*34} l3 3 l5-6`} stroke="white" strokeWidth="1.5" fill="none"/>}
          <text x="92" y={130+i*34} fill="white" fontSize="10" fontFamily="sans-serif" fontWeight="700">{cat}</text>
          <text x="92" y={143+i*34} fill="rgba(255,255,255,0.45)" fontSize="8.5" fontFamily="sans-serif">{items}</text>
        </g>
      ))}
      <text x="22" y="286" fill="rgba(255,255,255,0.4)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbBoundaries() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g7" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F97316"/>
          <stop offset="100%" stopColor="#C2410C"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g7)"/>
      {[60,90,120].map((r,i)=>(
        <circle key={i} cx="200" cy="148" r={r} fill="none" stroke={`rgba(255,255,255,${0.08+i*0.06})`} strokeWidth={2-i*0.3} strokeDasharray={i===0?"6 4":"none"}/>
      ))}
      <circle cx="200" cy="148" r="34" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.4)" strokeWidth="2"/>
      <text x="200" y="154" textAnchor="middle" fill="white" fontSize="12" fontFamily="sans-serif" fontWeight="700">YOU</text>
      <text x="200" y="48" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="sans-serif" letterSpacing="3">SETTING HEALTHY</text>
      <text x="200" y="64" textAnchor="middle" fill="white" fontSize="22" fontFamily="sans-serif" fontWeight="800">Boundaries</text>
      <text x="200" y="246" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="sans-serif">Recognise · Communicate · Hold</text>
      <text x="22" y="286" fill="rgba(255,255,255,0.4)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbSleep() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g8" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E3A5F"/>
          <stop offset="100%" stopColor="#0F1E3C"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g8)"/>
      {[[60,50,2],[120,30,1.5],[200,20,2.5],[290,40,1.5],[340,25,2],[80,80,1],[350,70,1.5],[160,65,1]].map(([x,y,r],i)=>(
        <circle key={i} cx={x} cy={y} r={r} fill="rgba(255,255,255,0.7)"/>
      ))}
      <path d="M230 80 Q200 120 170 90 Q195 60 230 80Z" fill="rgba(255,220,100,0.9)" stroke="rgba(255,200,50,0.3)" strokeWidth="1"/>
      <circle cx="215" cy="83" r="18" fill="#0F1E3C"/>
      <text x="200" y="165" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="sans-serif" letterSpacing="3">TIPS FOR BETTER</text>
      <text x="200" y="192" textAnchor="middle" fill="white" fontSize="34" fontFamily="sans-serif" fontWeight="800">Sleep</text>
      <text x="200" y="215" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="sans-serif">Wind down · Rest deeper · Wake restored</text>
      {["Z","z","z"].map((z,i)=>(
        <text key={i} x={270+i*18} y={120-i*14} fill="rgba(255,220,100,0.5)" fontSize={16-i*3} fontFamily="sans-serif" fontWeight="700">{z}</text>
      ))}
      <text x="22" y="286" fill="rgba(255,255,255,0.35)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbCheckIn() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g9" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA"/>
          <stop offset="100%" stopColor="#6D28D9"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g9)"/>
      <ellipse cx="200" cy="130" rx="70" ry="80" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5"/>
      <ellipse cx="200" cy="100" rx="30" ry="30" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
      <line x1="200" y1="130" x2="200" y2="210" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
      <text x="200" y="50" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="sans-serif" letterSpacing="3">SELF-CARE</text>
      <text x="200" y="240" textAnchor="middle" fill="white" fontSize="22" fontFamily="sans-serif" fontWeight="800">Check-In</text>
      <text x="200" y="262" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="sans-serif">How are you — really?</text>
      {[["Body",130,230],["Mind",200,230],["Soul",270,230]].map(([l,x,y])=>(
        <text key={String(l)} x={Number(x)} y={Number(y)} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="sans-serif">{l}</text>
      ))}
      <text x="22" y="286" fill="rgba(255,255,255,0.4)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbBingo() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g10" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB7185"/>
          <stop offset="100%" stopColor="#E11D48"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g10)"/>
      <text x="200" y="52" textAnchor="middle" fill="white" fontSize="30" fontFamily="sans-serif" fontWeight="900" letterSpacing="8">BINGO</text>
      {[0,1,2,3,4].map(col=>(
        <text key={col} x={90+col*52} y={52} textAnchor="middle" fill="white" fontSize="30" fontFamily="sans-serif" fontWeight="900">{["B","I","N","G","O"][col]}</text>
      ))}
      {[0,1,2,3,4].map(row=>[0,1,2,3,4].map(col=>{
        const isCenter = row===2&&col===2;
        return (
          <rect key={`${row}-${col}`} x={66+col*52} y={60+row*44} width="40" height="36" rx="6"
            fill={isCenter?"rgba(255,255,255,0.35)":row<2&&col<2?"rgba(255,255,255,0.18)":"rgba(255,255,255,0.08)"}
            stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
        );
      }))}
      <text x="200" y="84" textAnchor="middle" fill="white" fontSize="11" fontFamily="sans-serif" fontWeight="700">FREE</text>
      <text x="200" y="266" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="11" fontFamily="sans-serif">Self-Care Bingo · yuki.</text>
    </svg>
  );
}

function ThumbWorksheets() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g11" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399"/>
          <stop offset="100%" stopColor="#059669"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g11)"/>
      {[[-12,0],[0,0],[12,0]].map(([dx],i)=>(
        <g key={i} transform={`translate(${200+dx*22+i*2},${50+i*12})`}>
          <rect x="-50" y="0" width="100" height="130" rx="5" fill="rgba(255,255,255,0.9)" stroke="rgba(0,0,0,0.05)" strokeWidth="1"/>
          {[0,1,2,3,4,5].map(j=>(
            <line key={j} x1="-38" y1={22+j*16} x2="38" y2={22+j*16} stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
          ))}
          <line x1="-20" y1="0" x2="-20" y2="130" stroke="rgba(255,100,100,0.15)" strokeWidth="1"/>
        </g>
      ))}
      <text x="200" y="222" textAnchor="middle" fill="white" fontSize="22" fontFamily="sans-serif" fontWeight="800">Self-Care</text>
      <text x="200" y="246" textAnchor="middle" fill="white" fontSize="22" fontFamily="sans-serif" fontWeight="800">Worksheets</text>
      <text x="200" y="266" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily="sans-serif" letterSpacing="2">PRINTABLE COLLECTION</text>
      <text x="22" y="286" fill="rgba(255,255,255,0.5)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

function ThumbRollDie() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="g12" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBBF24"/>
          <stop offset="100%" stopColor="#D97706"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g12)"/>
      {[[-60,-20,14],[-10,-50,22],[50,-15,10],[60,40,18],[-50,50,12],[10,30,8]].map(([dx,dy,r],i)=>(
        <rect key={i} x={200+Number(dx)-Number(r)} y={130+Number(dy)-Number(r)} width={Number(r)*2} height={Number(r)*2} rx="4"
          fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5"/>
      ))}
      <rect x="140" y="70" width="120" height="120" rx="20" fill="rgba(255,255,255,0.9)" stroke="rgba(255,255,255,0.4)" strokeWidth="2"/>
      {[[168,98],[200,98],[232,98],[168,130],[232,130],[168,162],[200,162],[232,162]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="7" fill="#D97706"/>
      ))}
      <text x="200" y="232" textAnchor="middle" fill="white" fontSize="22" fontFamily="sans-serif" fontWeight="800">Roll the Die</text>
      <text x="200" y="256" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="11" fontFamily="sans-serif">Let chance pick your next act of care</text>
      <text x="22" y="286" fill="rgba(255,255,255,0.5)" fontSize="13" fontFamily="sans-serif" fontWeight="700">yuki.</text>
    </svg>
  );
}

// =============================================================================
// PDF DATA
// =============================================================================

interface PdfResource {
  file: string;
  title: string;
  desc: string;
  tag: Filter;
  Thumb: () => React.ReactElement;
}

const PDFS: PdfResource[] = [
  {
    file: "yuki-54321-grounding-technique.pdf",
    title: "5-4-3-2-1 Grounding Technique",
    desc: "A quick sensory anchoring exercise to pull you out of anxiety spirals and back into the present moment.",
    tag: "Anxiety",
    Thumb: Thumb5431,
  },
  {
    file: "yuki-anxiety-workbook.pdf",
    title: "Anxiety Workbook",
    desc: "Structured prompts and exercises to understand your anxiety triggers, patterns, and coping strategies.",
    tag: "Anxiety",
    Thumb: ThumbAnxiety,
  },
  {
    file: "yuki-cognitive-distortions.pdf",
    title: "Cognitive Distortions Guide",
    desc: "Identify and reframe the 10 most common thinking traps that quietly shape how you see yourself.",
    tag: "Mental Health",
    Thumb: ThumbCognitive,
  },
  {
    file: "yuki-depression-self-help-guide.pdf",
    title: "Depression Self-Help Guide",
    desc: "Gentle, evidence-based strategies for low days — from behavioural activation to small acts of self-kindness.",
    tag: "Mental Health",
    Thumb: ThumbDepression,
  },
  {
    file: "yuki-emotion-regulation-worksheet.pdf",
    title: "Emotion Regulation Worksheet",
    desc: "Name, understand, and work through difficult emotions without shutting down — step by step.",
    tag: "Emotions",
    Thumb: ThumbEmotion,
  },
  {
    file: "yuki-mental-health-selfcare-checklist.pdf",
    title: "Mental Health Self-Care Checklist",
    desc: "Daily, weekly, and monthly self-care actions organised by body, mind, social, and rest.",
    tag: "Self-Care",
    Thumb: ThumbChecklist,
  },
  {
    file: "yuki-setting-healthy-boundaries.pdf",
    title: "Setting Healthy Boundaries",
    desc: "A practical guide to recognising, communicating, and maintaining boundaries in relationships and work.",
    tag: "Mental Health",
    Thumb: ThumbBoundaries,
  },
  {
    file: "yuki-sleep-hygiene-tips.pdf",
    title: "Sleep Hygiene Tips",
    desc: "Science-backed habits and a wind-down routine to help you fall asleep faster and wake up feeling rested.",
    tag: "Wellness",
    Thumb: ThumbSleep,
  },
  {
    file: "Self Care - CheckIn.pdf",
    title: "Self-Care Check-In",
    desc: "A reflective check-in to assess how well you're taking care of yourself across the key areas of life.",
    tag: "Self-Care",
    Thumb: ThumbCheckIn,
  },
  {
    file: "Self-Care Bingo.pdf",
    title: "Self-Care Bingo",
    desc: "Turn self-care into a gentle game. Complete acts of kindness to yourself and mark them off your card.",
    tag: "Self-Care",
    Thumb: ThumbBingo,
  },
  {
    file: "Self-Cares - Worksheets.pdf",
    title: "Self-Care Worksheets",
    desc: "A collection of printable worksheets to help you build a personalised self-care routine that actually sticks.",
    tag: "Self-Care",
    Thumb: ThumbWorksheets,
  },
  {
    file: "Roll the die.pdf",
    title: "Roll the Die",
    desc: "Stuck in a rut? Let chance decide your next self-care activity. A playful prompt sheet for low-energy days.",
    tag: "Activity",
    Thumb: ThumbRollDie,
  },
];

// =============================================================================
// PAGE
// =============================================================================

export default function ResourcesPage() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Filter>("All");
  const filtered = active === "All" ? PDFS : PDFS.filter(p => p.tag === active);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Resources"
        title="Free tools to support your journey"
        subtitle="Downloadable worksheets, guides and activities. Click any card to download."
      />

      {/* Filter tabs */}
      <section className="px-4 pb-4 bg-yk-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const on = f === active;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActive(f)}
                  className={`px-4 py-2 rounded-full text-[12px] font-semibold tracking-[0.05em] transition-colors duration-200 border ${
                    on
                      ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                      : "bg-yk-surface text-yk-muted hover:text-yk-fg border-[var(--yk-border)] hover:border-[var(--yk-border-strong)]"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PDF grid */}
      <section className="px-4 pt-6 pb-20 lg:pb-28 bg-yk-bg">
        <div className="max-w-7xl mx-auto">
          <motion.div
            key={active}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            variants={stagger} initial="hidden" animate="show"
          >
            {filtered.map((pdf) => (
              <motion.a
                key={pdf.file}
                href={`/pdfs/${encodeURIComponent(pdf.file)}`}
                download={pdf.file}
                variants={cardIn}
                whileHover={reduce ? {} : { y: -5, transition: { duration: 0.18, ease: E } }}
                className="group bg-yk-surface rounded-2xl border border-[var(--yk-border)] hover:border-[#7C3AED]/50 overflow-hidden transition-colors duration-200 flex flex-col cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="aspect-[4/3] overflow-hidden rounded-t-2xl">
                  <pdf.Thumb />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display text-sm font-bold leading-[1.3] tracking-tight text-yk-fg group-hover:text-[#7C3AED] transition-colors duration-200 flex-1">
                      {pdf.title}
                    </h3>
                  </div>
                  <p className="text-yk-muted text-xs leading-relaxed flex-1 mb-3">{pdf.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-yk-faint">{pdf.tag}</span>
                    <div className="flex items-center gap-1 text-[#7C3AED] text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <DownloadSimple size={13} weight="bold" />
                      <span>Download</span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-yk-muted text-sm">No resources in this category yet.</div>
          )}
        </div>
      </section>

      {/* Newsletter strip */}
      <section className="px-4 pb-16 bg-yk-bg">
        <div className="max-w-7xl mx-auto">
          <div className="bg-yk-surface rounded-2xl border border-[var(--yk-border)] p-10 lg:p-14 flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
            <div className="max-w-md">
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#C084FC] mb-2">monthly letter</p>
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-yk-fg mb-2">
                One quiet email per month
              </h3>
              <p className="text-yk-muted text-sm leading-relaxed">
                New resources, prompts, and the occasional behind-the-scenes update. No sales pitches.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  function handle(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => setStatus("done"), 900);
  }

  if (status === "done") {
    return <p className="text-yk-fg text-sm font-medium">Subscribed. See you in the inbox.</p>;
  }
  return (
    <form onSubmit={handle} className="flex gap-2 w-full md:w-auto">
      <label htmlFor="news-email" className="sr-only">Email</label>
      <input
        id="news-email" type="email" required
        value={email} onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="flex-1 md:w-72 bg-yk-surface-2 rounded-lg px-4 py-3 text-sm text-yk-fg outline-none border border-[var(--yk-border-strong)] focus:border-[#7C3AED]/60 transition-colors placeholder:text-[var(--yk-placeholder)]"
      />
      <motion.button
        type="submit" disabled={status === "loading"}
        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.12 }}
        className="bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 text-white px-5 py-3 rounded-lg text-sm font-semibold whitespace-nowrap"
      >
        {status === "loading" ? "..." : "Subscribe"}
      </motion.button>
    </form>
  );
}
