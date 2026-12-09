import{j as n}from"./jsx-runtime-u17CrQMm.js";import{V as l}from"./VersionedBadge-Ddgg2ZjE.js";import{R as c,a as d}from"./RecordRow-rz1eGhNl.js";import"./Badge-DDBr7O0G.js";import"./classNames-CN4lTu6a.js";import"./i18n-gcXbswCU.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./ActionMenu-DiVAyEfW.js";import"./Button-DHgBO9qn.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-dDnTHWTD.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./SearchField-BdDCoEBa.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./Link-DRNzcX72.js";import"./Skeleton-B903cVsJ.js";import"./Stack-O704Rvb4.js";const m=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="48"><rect width="64" height="48" fill="#2d6a8f"/><circle cx="46" cy="14" r="6" fill="#f2c94c"/><path d="M0 48 22 20l14 16 8-8 20 20z" fill="#1b4d3e"/></svg>')}`,p="I tētahi ahiahi, e whakareri ana a Māui me ōna tuākana i tētahi hāngi, hai hākari mā rātau. Kātahi anō ka mutu ake te whakawera i ngā kōhatu, ka tō te rā, ka pōuri rawa mō rātau.",h=[{id:"publish",label:"Publish",onSelect:()=>{}},{id:"duplicate",label:"Duplicate",onSelect:()=>{}},{id:"archive",label:"Archive",onSelect:()=>{},tone:"danger"}],N={title:"RecordRow",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"One record in a list, as the block list of an elemental area and the rows layout of a grid render it. The row control is the link with `href` or the toggle with `onToggle`, and a click anywhere on the row clicks it. `handle` adds a drag handle in the inline padding."}}},decorators:[s=>n.jsx("div",{style:{maxWidth:"91rem"},children:s()})],args:{title:"He tino rawe nga poraka ihirangi",icon:"font-icon-block-banner",iconLabel:"Banner",summary:p,href:"/admin/global-content/blocks/EditForm/field/blocks/item/2/edit/",controlLabel:"Edit He tino rawe nga poraka ihirangi",controlTitle:"Edit this Banner block",actions:h,menuLabel:"More options for He tino rawe nga poraka ihirangi"}},e={},r={args:{title:"Our team",badges:n.jsx(l,{status:"modified"}),thumbnail:{src:m,alt:"Team photo"}}},a={args:{href:void 0,onToggle:()=>{},expanded:!0,controls:"story-panel",children:n.jsx("p",{id:"story-panel",children:"The inline edit form renders here."})}},o={args:{handle:{"aria-label":"Reorder He tino rawe nga poraka ihirangi"}}},t={args:{title:"This element is of obsolete type App\\Blocks\\RetiredBlock.",icon:"font-icon-block-layout",iconLabel:"App\\Blocks\\RetiredBlock",iconTone:"danger",clickable:!1}},i={render:()=>n.jsx(d,{})},_=["Default","WithStatusAndThumbnail","Toggle","WithHandle","NotClickable","Placeholder"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Our team',
    badges: <VersionedBadge status="modified" />,
    thumbnail: {
      src: thumbnail,
      alt: 'Team photo'
    }
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    href: undefined,
    onToggle: () => undefined,
    expanded: true,
    controls: 'story-panel',
    children: <p id="story-panel">The inline edit form renders here.</p>
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    handle: {
      'aria-label': 'Reorder He tino rawe nga poraka ihirangi'
    }
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'This element is of obsolete type App\\\\Blocks\\\\RetiredBlock.',
    icon: 'font-icon-block-layout',
    iconLabel: 'App\\\\Blocks\\\\RetiredBlock',
    iconTone: 'danger',
    clickable: false
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <RecordRowPlaceholder />
}`,...i.parameters?.docs?.source}}};export{e as Default,t as NotClickable,i as Placeholder,a as Toggle,o as WithHandle,r as WithStatusAndThumbnail,_ as __namedExportsOrder,N as default};
