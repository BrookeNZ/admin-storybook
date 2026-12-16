import{j as l}from"./jsx-runtime-u17CrQMm.js";import{S as h}from"./Stack-CsRQMg7M.js";import{T as g}from"./Text-DrCnfOFi.js";import{V as u}from"./VersionedBadge-C4yuRHFS.js";import{R as b,a as k}from"./RecordRow-BGf_E8Ui.js";import"./classNames-CN4lTu6a.js";import"./Badge-BDEcipIs.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./ActionMenu-H3ewFo5j.js";import"./Button-CbTCdts7.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-VsZGM_cU.js";import"./Popover-DtVf0UuB.js";import"./SearchField-vi8BseNf.js";import"./FieldHolderParts-C-CmIEvP.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./Heading-33s2IbqJ.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./useMergedRef-BlCVbb33.js";import"./AnchoredLayer-6FJVHbS0.js";import"./Link-CvrPQqmT.js";import"./Skeleton-C7gCsTfv.js";const f=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="48"><rect width="64" height="48" fill="#2d6a8f"/><circle cx="46" cy="14" r="6" fill="#f2c94c"/><path d="M0 48 22 20l14 16 8-8 20 20z" fill="#1b4d3e"/></svg>')}`,w="I tētahi ahiahi, e whakareri ana a Māui me ōna tuākana i tētahi hāngi, hai hākari mā rātau. Kātahi anō ka mutu ake te whakawera i ngā kōhatu, ka tō te rā, ka pōuri rawa mō rātau.",T=[{id:"publish",label:"Publish",onSelect:()=>{}},{id:"duplicate",label:"Duplicate",onSelect:()=>{}},{id:"archive",label:"Archive",onSelect:()=>{},tone:"danger"}],Y={title:"RecordRow",component:b,tags:["autodocs"],parameters:{docs:{description:{component:"One record in a list, as the block list of an elemental area and the rows layout of a grid render it. The row control is the link with `href` or the toggle with `onOpenChange`, and a click anywhere on the row clicks it. `handle` adds a drag handle in the inline padding."}}},decorators:[a=>l.jsx(h,{width:"lg",children:a()})],args:{title:"He tino rawe nga poraka ihirangi",icon:"font-icon-block-banner",iconLabel:"Banner",summary:w,href:"/admin/global-content/blocks/EditForm/field/blocks/item/2/edit/",controlLabel:"Edit He tino rawe nga poraka ihirangi",controlTitle:"Edit this Banner block",actions:T,menuLabel:"More options for He tino rawe nga poraka ihirangi"}},t={},n={args:{title:"Our team",badges:l.jsx(u,{status:"modified"}),thumbnail:{src:f,alt:"Team photo"}}},e={args:{href:void 0,open:!0,onOpenChange:()=>{},controls:"story-panel",children:l.jsx(g,{id:"story-panel",children:"The inline edit form renders here."})}},d=a=>({label:"Tabs",options:[{value:"Main",label:"Content"},{value:"Settings",label:"Settings",invalid:!0},{value:"History",label:"History"}],value:a,onChange:()=>{}}),p=async({canvas:a,userEvent:m})=>{await m.click(a.getByRole("button",{name:"More options for He tino rawe nga poraka ihirangi"}))},o={args:{...e.args,menuChoices:d("Main")},play:p},r={args:{...e.args,open:!1,menuChoices:d(null)},play:p},i={args:{handle:{"aria-label":"Reorder He tino rawe nga poraka ihirangi"}}},s={args:{title:"This element is of obsolete type App\\Blocks\\RetiredBlock.",icon:"font-icon-block-layout",iconLabel:"App\\Blocks\\RetiredBlock",iconTone:"danger",clickable:!1}},c={render:()=>l.jsx(k,{})},Z=["Default","WithStatusAndThumbnail","Toggle","ToggleWithTabChoices","CollapsedWithTabChoices","WithHandle","NotClickable","Placeholder"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    ...Toggle.args,
    menuChoices: tabChoices('Main')
  },
  play: openMenu
}`,...o.parameters?.docs?.source},description:{story:"An open row whose menu lists the tabs of its form before the actions, the shown tab checked and an invalid tab marked.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};export{r as CollapsedWithTabChoices,t as Default,s as NotClickable,c as Placeholder,e as Toggle,o as ToggleWithTabChoices,i as WithHandle,n as WithStatusAndThumbnail,Z as __namedExportsOrder,Y as default};
