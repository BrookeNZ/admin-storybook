import{j as e}from"./jsx-runtime-u17CrQMm.js";import{H as j}from"./Heading-33s2IbqJ.js";import{S as r,a as f}from"./Stack-CsRQMg7M.js";import{T as w}from"./TextInput-DOYmpj5P.js";import{F as z}from"./fieldLayoutContext-sbvHYxYV.js";import{i as g,I as v}from"./Icon-Biz6ZUIZ.js";import{r as k}from"./iframe-CE24dKuq.js";import{H as P,e as b,r as $,s as G,t as H}from"./icons-C4GFF_io.js";import"./classNames-CN4lTu6a.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./Text-DrCnfOFi.js";import"./FieldHolderParts-lsjlDX1u.js";import"./iconSizeContext-CEAqKKiq.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./preload-helper-PPVm8Dsz.js";const{PageImageIcon:N,...u}=H,h=["ArchiveIcon","CampaignsIcon","DatabaseIcon","FilesIcon","IssueIcon","ModelAdminIcon","PagesIcon","ReportsIcon","SectionIcon","SecurityIcon","SettingsIcon","TaxonomiesIcon"],x=["HomeIcon","PageTypeIcon"],A=Object.keys(u).filter(s=>!h.includes(s)&&!x.includes(s)).sort((s,a)=>s.localeCompare(a)),T=[{key:"section",title:"Section icons",names:h},{key:"page",title:"Page icons",names:x},{key:"general",title:"General icons",names:A}],xe={title:"Icon",tags:["autodocs"],parameters:{docs:{description:{component:"Every icon the package exports, grouped as section, page and general icons. Each name is the export to import. PageStatuses shows the page and home icons with their status dots, and PageImageIcon, the image a page type supplies, with the same dots."}}},args:{size:"md"},argTypes:{size:{control:"inline-radio",options:g}}},C=s=>`Import name of the ${s.replace(new RegExp("(?<=[a-z])(?=[A-Z])","g")," ").toLowerCase()}`,y=s=>{const a=k.useId();return e.jsx(z.Provider,{value:{inset:"none"},children:e.jsx(r,{spacing:6,wrap:!1,children:T.map(({key:o,title:n,names:I})=>e.jsxs(r,{as:"section","aria-labelledby":`${a}-${o}`,spacing:4,wrap:!1,children:[e.jsx("div",{className:"story-section-header",children:e.jsx(j,{id:`${a}-${o}`,level:2,size:"md",children:n})}),e.jsx("ul",{className:"story-gallery story-gallery--field",children:I.map(t=>{const S=u[t];return e.jsxs(r,{as:"li",direction:"row",align:"center",spacing:2,wrap:!1,children:[e.jsx("span",{className:"story-gallery__icon",children:e.jsx(S,{...s})}),e.jsx(f,{grow:!0,children:e.jsx(w,{id:`${a}-${t}`,label:"","aria-label":C(t),value:t,onChange:()=>{},readOnly:!0})})]},t)})})]},o))})})},c={args:{size:"lg"},render:s=>e.jsx(y,{...s})},i={args:{size:"sm"},render:s=>e.jsx(y,{...s})},l={render:s=>e.jsx("ul",{className:"story-gallery",children:g.map(a=>e.jsxs(r,{as:"li",align:"center",spacing:1,children:[e.jsx(G,{...s,size:a}),e.jsx("code",{children:a})]},a))})},p={args:{"aria-label":"Help"},render:s=>e.jsx(P,{...s})},m={render:s=>e.jsx(v,{viewBox:"0 0 12 12",...s,children:e.jsx("path",{d:"M6 10.66 1 2h10z"})})},E=[void 0,"modified","draft","archived"],F="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="3" fill="#0049a3"/></svg>'),L=[["PageTypeIcon",b],["HomeIcon",$],["PageImageIcon",s=>e.jsx(N,{...s,src:F})]],d={render:s=>e.jsx(r,{spacing:6,wrap:!1,children:L.map(([a,o])=>e.jsx("ul",{className:"story-gallery story-gallery--wide",children:E.map(n=>e.jsxs(r,{as:"li",align:"center",spacing:1,children:[e.jsx(o,{...s,status:n}),e.jsx("code",{children:`${a} ${n??"no status"}`})]},n??"none"))},a))})},ye=["All","AllSmall","Sizes","Labelled","Frame","PageStatuses"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg'
  },
  render: args => <Gallery {...args} />
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  },
  render: args => <Gallery {...args} />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <ul className="story-gallery">
      {iconSizes.map(size => <Stack as="li" key={size} align="center" spacing={1}>
          <iconSet.SettingsIcon {...args} size={size} />
          <code>{size}</code>
        </Stack>)}
    </ul>
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Help'
  },
  render: args => <iconSet.HelpIcon {...args} />
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <Icon viewBox="0 0 12 12" {...args}>
      <path d="M6 10.66 1 2h10z" />
    </Icon>
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={6} wrap={false}>
      {statusGlyphs.map(([name, Glyph]) => <ul key={name} className="story-gallery story-gallery--wide">
          {pageStatuses.map(status => <Stack as="li" key={status ?? 'none'} align="center" spacing={1}>
              <Glyph {...args} status={status} />
              <code>{\`\${name} \${status ?? 'no status'}\`}</code>
            </Stack>)}
        </ul>)}
    </Stack>
}`,...d.parameters?.docs?.source}}};export{c as All,i as AllSmall,m as Frame,p as Labelled,d as PageStatuses,l as Sizes,ye as __namedExportsOrder,xe as default};
