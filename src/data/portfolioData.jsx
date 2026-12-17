import React from 'react';
import { PenTool, Box, Database } from 'lucide-react';

import imgKingSalman from '../assets/Images/Projects/KingSalmanAirport.webp';
import imgMars from '../assets/Images/Projects/Mars.webp';
import imgDubai from '../assets/Images/Projects/DubaiMall.webp';
import imgFairmont from '../assets/Images/Projects/FairmontHotel.webp';
import imgPortSaid from '../assets/Images/Projects/PortSaidAirport.webp';
import imgAhlMasr from '../assets/Images/Projects/AhlMasrWalkway.webp';
import imgCentralBus from '../assets/Images/Projects/CentralBusstation.webp';
import imgBoysen from '../assets/Images/Projects/BoysenFactory.webp';
import imgChipsy from '../assets/Images/Projects/ChipsyFactory.webp';
import imgCleopatra from '../assets/Images/Projects/CleopatraMall.webp';
import imgHilton from '../assets/Images/Projects/HiltonHotel.webp';
import imgLavenir from '../assets/Images/Projects/L\'avenir.webp';
import imgGolfPalm from '../assets/Images/Projects/golfpalm.webp';
import imgZed from '../assets/Images/Projects/ZedClub.webp';

export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Resume', href: '#resume' },
  { name: 'Projects', href: '#projects' },
  { name: '3D Renders', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export const skills = [
  { name: 'Technical Office & Design', icon: <PenTool size={32} color="var(--accent-gold)" />, desc: 'Shop Drawings, MTO/BOQ Preparation, Sheet Metal Design, and CNC Cutting Coordination.' },
  { name: '3D Modeling & CAD', icon: <Box size={32} color="var(--accent-blue)" />, desc: 'AutoCAD and 3ds Max for electrical busbar systems, with working knowledge of Inventor and Revit.' },
  { name: 'Data & Automation', icon: <Database size={32} color="#10b981" />, desc: 'Power BI, Advanced Excel Modeling, and internal tools (HTML, CSS, JS, Tauri).' }
];

// Project details: fill `year` and `scope` when confirmed (for example:
// year: '2024', scope: '4000 A busbar trunking, 850 m of straight lengths and risers').
// Empty fields are hidden automatically in the project detail view.
export const projects = [
  {
    title: 'King Salman Airport, KSA',
    sector: 'Aviation',
    location: 'Saudi Arabia',
    year: '',
    scope: '',
    desc: 'Electrical busbar routing design and 3D modeling for airport infrastructure, through shop drawings and CNC fabrication files.',
    role: 'Preliminary design, shop drawings, fabrication coordination, and delivery documentation.',
    deliverables: ['Preliminary 2D/3D design', 'Shop drawings', 'CNC fabrication files', 'Delivery documentation'],
    highlights: ['Busbar routing design', '3D modeling of the distribution layout'],
    tags: ['Busbar Design', '3D Modeling'],
    img: imgKingSalman,
  },
  {
    title: 'New Mars Factory, Egypt',
    sector: 'Food & Beverage Industrial',
    location: 'Egypt',
    year: '',
    scope: '',
    desc: 'Busbar trunking layouts and production coordination for an industrial facility, with material take-offs prepared for fabrication.',
    role: 'Preliminary design, shop drawings, fabrication coordination, and delivery documentation.',
    deliverables: ['Busbar trunking layouts', 'Shop drawings', 'Material take-offs (MTOs)', 'Delivery documentation'],
    highlights: ['Routing coordinated for industrial production areas', 'Production follow-up through fabrication'],
    tags: ['Shop Drawings', 'MTOs'],
    img: imgMars,
  },
  {
    title: 'Dubai Mall, Egypt',
    sector: 'Commercial',
    location: 'Egypt',
    year: '',
    scope: '',
    desc: 'Commercial power distribution using busbar joints and risers, supported by visualization and delivery documentation.',
    role: 'Preliminary design, shop drawings, fabrication coordination, and delivery documentation.',
    deliverables: ['Preliminary design', 'Shop drawings', '3D visualization', 'Delivery documentation'],
    highlights: ['Complex busbar joints', 'Vertical riser coordination'],
    tags: ['Busbar Joints', 'Coordination'],
    img: imgDubai,
  },
  {
    title: 'Fairmont Hotel, KSA',
    sector: 'Hospitality',
    location: 'Saudi Arabia',
    year: '',
    scope: '',
    desc: 'Busbar systems design for a hotel project, including vertical riser alignment, shop drawings, and fabrication support.',
    role: 'Technical design and fabrication support.',
    deliverables: ['Technical design', 'Shop drawings', 'Fabrication support'],
    highlights: ['Vertical riser alignments', 'Coordination of riser routes through the building'],
    tags: ['Vertical Risers', 'Fabrication Support'],
    img: imgFairmont,
  },
  {
    title: 'Port Said Airport, Egypt',
    sector: 'Aviation',
    location: 'Port Said, Egypt',
    year: '',
    scope: '',
    desc: 'Power distribution mapping for an aviation facility using heavy-duty busbar configurations, with BOQs and CNC router cutting files.',
    role: 'Technical design and fabrication support.',
    deliverables: ['Technical design', 'Bills of quantities (BOQs)', 'CNC router cutting files', 'Fabrication support'],
    highlights: ['Heavy-duty busbar configurations', 'Fabrication-ready cutting layouts'],
    tags: ['BOQs', 'CNC Layouts'],
    img: imgPortSaid,
  },
  {
    title: 'Ahl Misr Walkway',
    sector: 'Public Infrastructure',
    location: '',
    year: '',
    scope: '',
    desc: 'Custom busbar alignments for a public walkway project, with material submittals and site-specific fabrication layouts.',
    role: 'Busbar alignment design, material submittals, and fabrication layouts.',
    deliverables: ['Busbar alignment drawings', 'Material submittals', 'Site-specific fabrication layouts'],
    highlights: ['Custom alignments for the walkway layout'],
    tags: ['Busbar Alignments', 'Submittals'],
    img: imgAhlMasr,
  },
  {
    title: 'Central Bus Station',
    sector: 'Transportation',
    location: '',
    year: '',
    scope: '',
    desc: 'Shop drawings and fabrication planning for station-wide electrical busbar distribution.',
    role: 'Shop drawings and fabrication planning.',
    deliverables: ['Shop drawings', 'Fabrication planning', 'Distribution layouts'],
    highlights: ['Station-wide distribution coordination'],
    tags: ['Shop Drawings', 'Distribution'],
    img: imgCentralBus,
  },
  {
    title: 'Boysen Factory',
    sector: 'Industrial',
    location: '',
    year: '',
    scope: '',
    desc: 'Industrial busbar design with high-power routing coordination, voltage-drop calculations, and CNC layouts.',
    role: 'Busbar design, voltage-drop calculations, and CNC layout coordination.',
    deliverables: ['Busbar design drawings', 'Voltage-drop calculations', 'CNC layouts'],
    highlights: ['High-power routing coordination'],
    tags: ['Voltage Drop', 'CNC Layouts'],
    img: imgBoysen,
  },
  {
    title: 'Chipsy Factory',
    sector: 'Food Industrial',
    location: '',
    year: '',
    scope: '',
    desc: 'Busbar trunking for a snack production plant, including layout coordination, sheet-metal bend deductions, and MTO generation.',
    role: 'Layout coordination, sheet-metal bend deductions, and MTO generation.',
    deliverables: ['Busbar trunking layouts', 'Sheet-metal bend deduction calculations', 'Material take-offs (MTOs)'],
    highlights: ['Fabrication quantities generated from the coordinated layout'],
    tags: ['Bend Deductions', 'Trunking'],
    img: imgChipsy,
  },
  {
    title: 'Cleopatra Mall',
    sector: 'Commercial',
    location: '',
    year: '',
    scope: '',
    desc: 'Electrical routing for a commercial complex, supported by dynamic computational models for short-circuit limits in busbar runs.',
    role: 'Electrical routing design and short-circuit limit modeling.',
    deliverables: ['Electrical routing drawings', 'Dynamic computational models', 'Short-circuit limit checks'],
    highlights: ['Calculation models used to check busbar run limits'],
    tags: ['Short-Circuit Limits', 'Models'],
    img: imgCleopatra,
  },
  {
    title: 'Hilton Hotel Hurghada',
    sector: 'Hospitality',
    location: 'Hurghada, Egypt',
    year: '',
    scope: '',
    desc: 'Busbar power distribution for a resort hotel, with shop drawings for horizontal and vertical busbar intersections.',
    role: 'Shop drawings for horizontal and vertical busbar intersections.',
    deliverables: ['Shop drawings', 'Horizontal intersection details', 'Vertical intersection details'],
    highlights: ['Intersection coordination between horizontal runs and risers'],
    tags: ['Shop Drawings', 'Intersections'],
    img: imgHilton,
  },
  {
    title: "L'avenir City",
    sector: 'Mixed-Use Development',
    location: '',
    year: '',
    scope: '',
    desc: 'Busbar network coordination across residential and commercial blocks, with complete technical documentation.',
    role: 'Busbar network coordination and technical documentation.',
    deliverables: ['Busbar network layouts', 'Coordination drawings', 'Technical documentation'],
    highlights: ['Distribution coordinated across multiple blocks'],
    tags: ['Busbar Networks', 'Documentation'],
    img: imgLavenir,
  },
  {
    title: 'Golf Palm Hills',
    sector: 'Residential',
    location: '',
    year: '',
    scope: '',
    desc: 'Residential busbar distribution supported by 3D engineering models and fabrication coordination.',
    role: '3D engineering modeling and fabrication coordination.',
    deliverables: ['3D engineering models', 'Busbar distribution drawings', 'Fabrication coordination'],
    highlights: ['Model-based coordination before fabrication'],
    tags: ['3D Models', 'Fabrication'],
    img: imgGolfPalm,
  },
  {
    title: 'Zed East Club',
    sector: 'Sports & Leisure',
    location: '',
    year: '',
    scope: '',
    desc: 'Power routing for a sports club facility, with busbar joints and trunking designed for high-load recreational equipment.',
    role: 'Busbar joint and trunking design for high-load equipment.',
    deliverables: ['Power routing drawings', 'Busbar joint details', 'Trunking layouts'],
    highlights: ['Distribution designed around high-load recreational equipment'],
    tags: ['Busbar Joints', 'Trunking'],
    img: imgZed,
  },
];
