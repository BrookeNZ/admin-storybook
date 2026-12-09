import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as P}from"./iframe-Bp4XEeWu.js";import{B as s}from"./Button-DHgBO9qn.js";import{P as V,M as t}from"./Popover-atSrjHpU.js";import{H as k,a as _}from"./heldControls-C-bH_iCP.js";import{E as A,b as E,L as C,c as D}from"./icons-DOjFVvtC.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./SearchField-BdDCoEBa.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./i18n-gcXbswCU.js";import"./useMergedRef-D6PAcVzm.js";import"./AnchoredLayer-CYGeHMQx.js";import"./Checkbox-DsoKok2e.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./Tip-DgPJQkQZ.js";import"./IconButton-VbyQpYoj.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";const pe={title:"Popover",component:V,tags:["autodocs"],parameters:{docs:{description:{component:"Popover is a group of fields. Menu with a visible title is the dropdown trigger. Stories that show the panel open it in the canvas."}}},args:{id:"Form_EditForm_MoreOptions","aria-label":"More options",children:e.jsxs(e.Fragment,{children:[e.jsx(k,{name:"URLSegment",label:"URL segment",defaultValue:"about-us"}),e.jsx(_,{name:"ShowInMenus",label:"Show in menus?",defaultChecked:!0})]})}},n=async({canvas:r,userEvent:a})=>{await a.click(r.getAllByRole("button")[0])},l={},d={play:n},p={args:{title:"Page options",heading:"Page options"},play:n},m={args:{title:"Page options",align:"start"},play:n},u={args:{placement:"top"},parameters:{layout:"centered"},play:n},g={args:{disabled:!0}},L=r=>{const[a,o]=P.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(V,{...r,open:a,onOpenChange:o}),e.jsx("p",{children:a?"Open":"Closed"})]})},h={render:r=>e.jsx(L,{...r}),play:n},f=r=>{const[a,o]=P.useState("list");return e.jsxs(t,{...r,children:[e.jsx(s,{variant:"tertiary",role:"menuitemradio","aria-checked":a==="list",tone:a==="list"?"accent":void 0,icon:e.jsx(C,{}),onClick:()=>o("list"),children:"List view"}),e.jsx(s,{variant:"tertiary",role:"menuitemradio","aria-checked":a==="split",tone:a==="split"?"accent":void 0,icon:e.jsx(D,{}),onClick:()=>o("split"),children:"Split view"})]})},S=e.jsxs(e.Fragment,{children:[e.jsx(s,{variant:"tertiary",icon:e.jsx(A,{size:"sm"}),children:"Edit"}),e.jsx(s,{variant:"tertiary",icon:e.jsx(E,{size:"sm"}),children:"Archive"}),e.jsx(s,{variant:"tertiary",tone:"danger",children:"Delete"})]}),y={name:"Menu",args:{children:S},render:r=>e.jsx(t,{...r})},c={args:{children:S},render:r=>e.jsx(t,{...r,size:"sm"})},x={args:{children:S},render:r=>e.jsx(t,{...r}),play:n},v={args:{children:S},render:r=>e.jsx(t,{...r,"aria-label":void 0}),play:n},w={args:{id:"Form_EditForm_View","aria-label":"View",title:"View",children:void 0},render:r=>e.jsx(f,{...r,icon:e.jsx(C,{}),variant:"tertiary"}),play:n},b={args:{id:"Form_EditForm_View","aria-label":"View",title:"View",children:void 0},render:r=>e.jsx(f,{...r,icon:e.jsx(C,{}),variant:"tertiary"})},O=["Content","Quote","Cards","Image gallery","Video","Accordion","Call to action","Form"],B=r=>{const[a,o]=P.useState(""),F=O.filter(i=>i.toLowerCase().includes(a.trim().toLowerCase()));return e.jsx(t,{...r,search:{value:a,onChange:o,label:"Search blocks"},onOpenChange:i=>!i&&o(""),children:F.map(i=>e.jsx(s,{variant:"tertiary",children:i},i))})},j={args:{id:"Form_EditForm_AddBlock","aria-label":"Add a block",title:"Add a block",children:void 0},render:r=>e.jsx(B,{...r,variant:"primary"}),play:n},M={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(s,{variant:"tertiary",children:"Duplicate this page and every page below it in the site tree"}),e.jsx(s,{variant:"tertiary",children:"Archive"})]})},render:r=>e.jsx(t,{...r}),play:n},me=["Closed","Open","WithTitle","AlignStart","PlacementTop","Disabled","Controlled","MenuClosed","MenuSmall","MenuOpen","MenuDefaultName","MenuDropdown","MenuDropdownClosed","MenuSearchable","MenuLongText"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: openPanel
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Page options',
    heading: 'Page options'
  },
  play: openPanel
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Page options',
    align: 'start'
  },
  play: openPanel
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'top'
  },
  parameters: {
    layout: 'centered'
  },
  play: openPanel
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledPopover {...args} />,
  play: openPanel
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Menu',
  args: {
    children: actions
  },
  render: args => <Menu {...args} />
}`,...y.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: actions
  },
  render: args => <Menu {...args} size="sm" />
}`,...c.parameters?.docs?.source},description:{story:"The small options button, 28px square, as a block row renders it.",...c.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: actions
  },
  render: args => <Menu {...args} />,
  play: openPanel
}`,...x.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: actions
  },
  render: args => <Menu {...args} aria-label={undefined} />,
  play: openPanel
}`,...v.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_View',
    'aria-label': 'View',
    title: 'View',
    children: undefined
  },
  render: args => <ViewMenu {...args} icon={<ListViewIcon />} variant="tertiary" />,
  play: openPanel
}`,...w.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_View',
    'aria-label': 'View',
    title: 'View',
    children: undefined
  },
  render: args => <ViewMenu {...args} icon={<ListViewIcon />} variant="tertiary" />
}`,...b.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_AddBlock',
    'aria-label': 'Add a block',
    title: 'Add a block',
    children: undefined
  },
  render: args => <SearchableMenu {...args} variant="primary" />,
  play: openPanel
}`,...j.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <Button variant="tertiary">Duplicate this page and every page below it in the site tree</Button>
        <Button variant="tertiary">Archive</Button>
      </>
  },
  render: args => <Menu {...args} />,
  play: openPanel
}`,...M.parameters?.docs?.source}}};export{m as AlignStart,l as Closed,h as Controlled,g as Disabled,y as MenuClosed,v as MenuDefaultName,w as MenuDropdown,b as MenuDropdownClosed,M as MenuLongText,x as MenuOpen,j as MenuSearchable,c as MenuSmall,d as Open,u as PlacementTop,p as WithTitle,me as __namedExportsOrder,pe as default};
