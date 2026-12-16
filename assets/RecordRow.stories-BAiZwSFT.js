import{j as a}from"./jsx-runtime-u17CrQMm.js";import{S as h}from"./Stack-CsRQMg7M.js";import{T as g}from"./Text-DrCnfOFi.js";import{V as u}from"./VersionedBadge-C4yuRHFS.js";import{R as b,a as k}from"./RecordRow-DdHsOy9A.js";import{h as f,o as w}from"./icons-97YzuFHW.js";import"./classNames-CN4lTu6a.js";import"./Badge-BDEcipIs.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./iframe-C8qGOQkb.js";import"./preload-helper-PPVm8Dsz.js";import"./ActionMenu-kTu4kvO7.js";import"./Button-C179wVUc.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DpSjd_9g.js";import"./Popover-ChjoXklM.js";import"./SearchField-CzAeXezt.js";import"./FieldHolderParts-CfmF0tuF.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./Heading-33s2IbqJ.js";import"./useMergedRef-BLjy9K40.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./InvalidMark-9t_I6EaQ.js";import"./Link-DmZ0zB8o.js";import"./Skeleton-C7gCsTfv.js";import"./Icon-bMO0nthz.js";const T=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="48"><rect width="64" height="48" fill="#2d6a8f"/><circle cx="46" cy="14" r="6" fill="#f2c94c"/><path d="M0 48 22 20l14 16 8-8 20 20z" fill="#1b4d3e"/></svg>')}`,C="I tētahi ahiahi, e whakareri ana a Māui me ōna tuākana i tētahi hāngi, hai hākari mā rātau. Kātahi anō ka mutu ake te whakawera i ngā kōhatu, ka tō te rā, ka pōuri rawa mō rātau.",y=[{id:"publish",label:"Publish",onSelect:()=>{}},{id:"duplicate",label:"Duplicate",onSelect:()=>{}},{id:"archive",label:"Archive",onSelect:()=>{},tone:"danger"}],ae={title:"RecordRow",component:b,tags:["autodocs"],parameters:{docs:{description:{component:"One record in a list, as the block list of an elemental area and the rows layout of a grid render it. The row control is the link with `href` or the toggle with `onOpenChange`, and a click anywhere on the row clicks it. `handle` adds a drag handle in the inline padding."}}},decorators:[o=>a.jsx(h,{width:"lg",children:o()})],args:{title:"He tino rawe nga poraka ihirangi",icon:a.jsx(w,{}),iconLabel:"Banner",summary:C,href:"/admin/global-content/blocks/EditForm/field/blocks/item/2/edit/",controlLabel:"Edit He tino rawe nga poraka ihirangi",controlTitle:"Edit this Banner block",actions:y,menuLabel:"More options for He tino rawe nga poraka ihirangi"}},n={},i={args:{title:"Our team",badges:a.jsx(u,{status:"modified"}),thumbnail:{src:T,alt:"Team photo"}}},e={args:{href:void 0,open:!0,onOpenChange:()=>{},controls:"story-panel",children:a.jsx(g,{id:"story-panel",children:"The inline edit form renders here."})}},d=o=>({label:"Tabs",options:[{value:"Main",label:"Content"},{value:"Settings",label:"Settings",invalid:!0},{value:"History",label:"History"}],value:o,onChange:()=>{}}),p=async({canvas:o,userEvent:m})=>{await m.click(o.getByRole("button",{name:"More options for He tino rawe nga poraka ihirangi"}))},r={args:{...e.args,menuChoices:d("Main")},play:p},t={args:{...e.args,open:!1,menuChoices:d(null)},play:p},s={args:{handle:{"aria-label":"Reorder He tino rawe nga poraka ihirangi"}}},c={args:{title:"This element is of obsolete type App\\Blocks\\RetiredBlock.",icon:a.jsx(f,{}),iconLabel:"App\\Blocks\\RetiredBlock",iconTone:"danger",clickable:!1}},l={render:()=>a.jsx(k,{})},oe=["Default","WithStatusAndThumbnail","Toggle","ToggleWithTabChoices","CollapsedWithTabChoices","WithHandle","NotClickable","Placeholder"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Our team',
    badges: <VersionedBadge status="modified" />,
    thumbnail: {
      src: thumbnail,
      alt: 'Team photo'
    }
  }
}`,...i.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    href: undefined,
    open: true,
    onOpenChange: () => undefined,
    controls: 'story-panel',
    children: <Text id="story-panel">The inline edit form renders here.</Text>
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    ...Toggle.args,
    menuChoices: tabChoices('Main')
  },
  play: openMenu
}`,...r.parameters?.docs?.source},description:{story:"An open row whose menu lists the tabs of its form before the actions, the shown tab checked and an invalid tab marked.",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    ...Toggle.args,
    open: false,
    menuChoices: tabChoices(null)
  },
  play: openMenu
}`,...t.parameters?.docs?.source},description:{story:"A closed row: its menu lists the tabs with none checked, and picking one opens the row on that tab.",...t.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    handle: {
      'aria-label': 'Reorder He tino rawe nga poraka ihirangi'
    }
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'This element is of obsolete type App\\\\Blocks\\\\RetiredBlock.',
    icon: <ExclamationIcon />,
    iconLabel: 'App\\\\Blocks\\\\RetiredBlock',
    iconTone: 'danger',
    clickable: false
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <RecordRowPlaceholder />
}`,...l.parameters?.docs?.source}}};export{t as CollapsedWithTabChoices,n as Default,c as NotClickable,l as Placeholder,e as Toggle,r as ToggleWithTabChoices,s as WithHandle,i as WithStatusAndThumbnail,oe as __namedExportsOrder,ae as default};
