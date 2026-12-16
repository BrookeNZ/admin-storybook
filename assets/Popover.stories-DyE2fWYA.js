import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as C}from"./iframe-C8qGOQkb.js";import{B as n}from"./Button-C179wVUc.js";import{T as A}from"./Text-DrCnfOFi.js";import{P as k,M as o,a as _,b as E}from"./Popover-ChjoXklM.js";import{H as T,a as D}from"./heldControls-CvZX2-YF.js";import{E as L,A as O,L as V,b as B}from"./icons-97YzuFHW.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DpSjd_9g.js";import"./classNames-CN4lTu6a.js";import"./SearchField-CzAeXezt.js";import"./FieldHolderParts-CfmF0tuF.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./useMergedRef-BLjy9K40.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./Checkbox-HhqsQSN5.js";import"./FieldHolder-DhywJHfc.js";import"./ErrorText-Bh-bebGL.js";import"./Tip-8b4sS8DV.js";import"./IconButton-D5IScnHF.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-3rq6K-Sz.js";import"./Icon-bMO0nthz.js";const Me={title:"Popover",component:k,tags:["autodocs"],parameters:{docs:{description:{component:"Popover is a group of fields. Menu with a visible title is the dropdown trigger. Stories that show the panel open it in the canvas."}}},args:{id:"Form_EditForm_MoreOptions","aria-label":"More options",children:e.jsxs(e.Fragment,{children:[e.jsx(T,{name:"URLSegment",label:"URL segment",defaultValue:"about-us"}),e.jsx(D,{name:"ShowInMenus",label:"Show in menus?",defaultChecked:!0})]})}},s=async({canvas:r,userEvent:a})=>{await a.click(r.getAllByRole("button")[0])},p={},m={play:s},u={args:{title:"Page options",heading:"Page options"},play:s},g={args:{title:"Page options",align:"start"},play:s},h={args:{placement:"top"},parameters:{layout:"centered"},play:s},y={args:{disabled:!0}},I=r=>{const[a,t]=C.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(k,{...r,open:a,onOpenChange:t}),e.jsx(A,{children:a?"Open":"Closed"})]})},v={render:r=>e.jsx(I,{...r}),play:s},F=r=>{const[a,t]=C.useState("list");return e.jsxs(o,{...r,children:[e.jsx(n,{variant:"tertiary",role:"menuitemradio","aria-checked":a==="list",tone:a==="list"?"accent":void 0,icon:e.jsx(V,{}),onClick:()=>t("list"),children:"List view"}),e.jsx(n,{variant:"tertiary",role:"menuitemradio","aria-checked":a==="split",tone:a==="split"?"accent":void 0,icon:e.jsx(B,{}),onClick:()=>t("split"),children:"Split view"})]})},f=e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"tertiary",icon:e.jsx(L,{size:"sm"}),children:"Edit"}),e.jsx(n,{variant:"tertiary",icon:e.jsx(O,{size:"sm"}),children:"Archive"}),e.jsx(n,{variant:"tertiary",tone:"danger",children:"Delete"})]}),x={name:"Menu",args:{children:f},render:r=>e.jsx(o,{...r})},l={args:{children:f},render:r=>e.jsx(o,{...r,size:"sm"})},b={args:{children:f},render:r=>e.jsx(o,{...r}),play:s},j={args:{children:f},render:r=>e.jsx(o,{...r,"aria-label":void 0}),play:s},M={args:{id:"Form_EditForm_View","aria-label":"View",title:"View",children:void 0},render:r=>e.jsx(F,{...r,icon:e.jsx(V,{}),variant:"tertiary"}),play:s},w={args:{id:"Form_EditForm_View","aria-label":"View",title:"View",children:void 0},render:r=>e.jsx(F,{...r,icon:e.jsx(V,{}),variant:"tertiary"})},G=["Content","Quote","Cards","Image gallery","Video","Accordion","Call to action","Form"],z=r=>{const[a,t]=C.useState(""),i=G.filter(c=>c.toLowerCase().includes(a.trim().toLowerCase()));return e.jsx(o,{...r,search:{value:a,onChange:t,label:"Search blocks"},onOpenChange:c=>!c&&t(""),children:i.map(c=>e.jsx(n,{variant:"tertiary",children:c},c))})},S={args:{id:"Form_EditForm_AddBlock","aria-label":"Add a block",title:"Add a block",children:void 0},render:r=>e.jsx(z,{...r,variant:"primary"}),play:s},P={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"tertiary",children:"Duplicate this page and every page below it in the site tree"}),e.jsx(n,{variant:"tertiary",children:"Archive"})]})},render:r=>e.jsx(o,{...r}),play:s},R=r=>{const[a,t]=C.useState("Main");return e.jsxs(o,{...r,children:[e.jsx(_,{"aria-label":"Tabs",children:[{value:"Main",label:"Content"},{value:"Settings",label:"Settings"}].map(i=>e.jsx(n,{variant:"tertiary",role:"menuitemradio","aria-checked":a===i.value,tone:a===i.value?"accent":void 0,onClick:()=>t(i.value),children:i.label},i.value))}),e.jsx(E,{}),e.jsx(n,{variant:"tertiary",children:"Duplicate"}),e.jsx(n,{variant:"tertiary",children:"Archive"})]})},d={args:{children:void 0},render:r=>e.jsx(R,{...r}),play:s},we=["Closed","Open","WithTitle","AlignStart","PlacementTop","Disabled","Controlled","MenuClosed","MenuSmall","MenuOpen","MenuDefaultName","MenuDropdown","MenuDropdownClosed","MenuSearchable","MenuLongText","MenuWithGroup"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: openPanel
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Page options',
    heading: 'Page options'
  },
  play: openPanel
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Page options',
    align: 'start'
  },
  play: openPanel
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'top'
  },
  parameters: {
    layout: 'centered'
  },
  play: openPanel
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledPopover {...args} />,
  play: openPanel
}`,...v.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Menu',
  args: {
    children: actions
  },
  render: args => <Menu {...args} />
}`,...x.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    children: actions
  },
  render: args => <Menu {...args} size="sm" />
}`,...l.parameters?.docs?.source},description:{story:"The small options button, 28px square, as a block row renders it.",...l.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    children: actions
  },
  render: args => <Menu {...args} />,
  play: openPanel
}`,...b.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    children: actions
  },
  render: args => <Menu {...args} aria-label={undefined} />,
  play: openPanel
}`,...j.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_View',
    'aria-label': 'View',
    title: 'View',
    children: undefined
  },
  render: args => <ViewMenu {...args} icon={<ListViewIcon />} variant="tertiary" />,
  play: openPanel
}`,...M.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_View',
    'aria-label': 'View',
    title: 'View',
    children: undefined
  },
  render: args => <ViewMenu {...args} icon={<ListViewIcon />} variant="tertiary" />
}`,...w.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_AddBlock',
    'aria-label': 'Add a block',
    title: 'Add a block',
    children: undefined
  },
  render: args => <SearchableMenu {...args} variant="primary" />,
  play: openPanel
}`,...S.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <Button variant="tertiary">Duplicate this page and every page below it in the site tree</Button>
        <Button variant="tertiary">Archive</Button>
      </>
  },
  render: args => <Menu {...args} />,
  play: openPanel
}`,...P.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    children: undefined
  },
  render: args => <GroupedMenu {...args} />,
  play: openPanel
}`,...d.parameters?.docs?.source},description:{story:"A named group of radio items, a separator, then the actions, as a block row's menu lists the tabs of its form.",...d.parameters?.docs?.description}}};export{g as AlignStart,p as Closed,v as Controlled,y as Disabled,x as MenuClosed,j as MenuDefaultName,M as MenuDropdown,w as MenuDropdownClosed,P as MenuLongText,b as MenuOpen,S as MenuSearchable,l as MenuSmall,d as MenuWithGroup,m as Open,h as PlacementTop,u as WithTitle,we as __namedExportsOrder,Me as default};
