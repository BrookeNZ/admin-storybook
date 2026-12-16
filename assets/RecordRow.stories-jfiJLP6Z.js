import{j as l}from"./jsx-runtime-u17CrQMm.js";import{S as h}from"./Stack-CsRQMg7M.js";import{T as g}from"./Text-DrCnfOFi.js";import{V as u}from"./VersionedBadge-C4yuRHFS.js";import{R as b,a as k}from"./RecordRow-CgS7ff6W.js";import"./classNames-CN4lTu6a.js";import"./Badge-BDEcipIs.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./ActionMenu-C1gIhOxn.js";import"./Button-CdgXuAB5.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DGmnkSTz.js";import"./Popover-DolNIVHu.js";import"./SearchField-7MyBOxfD.js";import"./FieldHolderParts-BcMHbRsv.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./Heading-33s2IbqJ.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./InvalidMark-RZXAb6dB.js";import"./Link-BCdmpf_v.js";import"./Skeleton-C7gCsTfv.js";const f=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="48"><rect width="64" height="48" fill="#2d6a8f"/><circle cx="46" cy="14" r="6" fill="#f2c94c"/><path d="M0 48 22 20l14 16 8-8 20 20z" fill="#1b4d3e"/></svg>')}`,w="I tētahi ahiahi, e whakareri ana a Māui me ōna tuākana i tētahi hāngi, hai hākari mā rātau. Kātahi anō ka mutu ake te whakawera i ngā kōhatu, ka tō te rā, ka pōuri rawa mō rātau.",T=[{id:"publish",label:"Publish",onSelect:()=>{}},{id:"duplicate",label:"Duplicate",onSelect:()=>{}},{id:"archive",label:"Archive",onSelect:()=>{},tone:"danger"}],Z={title:"RecordRow",component:b,tags:["autodocs"],parameters:{docs:{description:{component:"One record in a list, as the block list of an elemental area and the rows layout of a grid render it. The row control is the link with `href` or the toggle with `onOpenChange`, and a click anywhere on the row clicks it. `handle` adds a drag handle in the inline padding."}}},decorators:[o=>l.jsx(h,{width:"lg",children:o()})],args:{title:"He tino rawe nga poraka ihirangi",icon:"font-icon-block-banner",iconLabel:"Banner",summary:w,href:"/admin/global-content/blocks/EditForm/field/blocks/item/2/edit/",controlLabel:"Edit He tino rawe nga poraka ihirangi",controlTitle:"Edit this Banner block",actions:T,menuLabel:"More options for He tino rawe nga poraka ihirangi"}},t={},n={args:{title:"Our team",badges:l.jsx(u,{status:"modified"}),thumbnail:{src:f,alt:"Team photo"}}},e={args:{href:void 0,open:!0,onOpenChange:()=>{},controls:"story-panel",children:l.jsx(g,{id:"story-panel",children:"The inline edit form renders here."})}},d=o=>({label:"Tabs",options:[{value:"Main",label:"Content"},{value:"Settings",label:"Settings",invalid:!0},{value:"History",label:"History"}],value:o,onChange:()=>{}}),p=async({canvas:o,userEvent:m})=>{await m.click(o.getByRole("button",{name:"More options for He tino rawe nga poraka ihirangi"}))},a={args:{...e.args,menuChoices:d("Main")},play:p},r={args:{...e.args,open:!1,menuChoices:d(null)},play:p},i={args:{handle:{"aria-label":"Reorder He tino rawe nga poraka ihirangi"}}},s={args:{title:"This element is of obsolete type App\\Blocks\\RetiredBlock.",icon:"font-icon-block-layout",iconLabel:"App\\Blocks\\RetiredBlock",iconTone:"danger",clickable:!1}},c={render:()=>l.jsx(k,{})},ee=["Default","WithStatusAndThumbnail","Toggle","ToggleWithTabChoices","CollapsedWithTabChoices","WithHandle","NotClickable","Placeholder"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Our team',
    badges: <VersionedBadge status="modified" />,
    thumbnail: {
      src: thumbnail,
      alt: 'Team photo'
    }
  }
}`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    href: undefined,
    open: true,
    onOpenChange: () => undefined,
    controls: 'story-panel',
    children: <Text id="story-panel">The inline edit form renders here.</Text>
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    ...Toggle.args,
    menuChoices: tabChoices('Main')
  },
  play: openMenu
}`,...a.parameters?.docs?.source},description:{story:"An open row whose menu lists the tabs of its form before the actions, the shown tab checked and an invalid tab marked.",...a.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    ...Toggle.args,
    open: false,
    menuChoices: tabChoices(null)
  },
  play: openMenu
}`,...r.parameters?.docs?.source},description:{story:"A closed row: its menu lists the tabs with none checked, and picking one opens the row on that tab.",...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    handle: {
      'aria-label': 'Reorder He tino rawe nga poraka ihirangi'
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'This element is of obsolete type App\\\\Blocks\\\\RetiredBlock.',
    icon: 'font-icon-block-layout',
    iconLabel: 'App\\\\Blocks\\\\RetiredBlock',
    iconTone: 'danger',
    clickable: false
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <RecordRowPlaceholder />
}`,...c.parameters?.docs?.source}}};export{r as CollapsedWithTabChoices,t as Default,s as NotClickable,c as Placeholder,e as Toggle,a as ToggleWithTabChoices,i as WithHandle,n as WithStatusAndThumbnail,ee as __namedExportsOrder,Z as default};
