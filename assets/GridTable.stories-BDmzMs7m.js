import{w as K,a,s as k}from"./chrome-Ng0dxQ0J.js";import{GridTable as V}from"./GridTable-KzRB5TvF.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-8EX0xr4S.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./linkContext-DwcoPIVT.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-CONU9bBV.js";import"./relogin-BmkD8zsl.js";import"./Dialog-BlvTE7mi.js";import"./Alert-CcVeVKbw.js";import"./NoticeShell-Dnx5W24n.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./children-C88kILqT.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./tabStripRuleContext-DtnmPvmy.js";import"./formSchema-KvSQrg4n.js";import"./fieldProps-ChYhALkl.js";import"./Toast-BYxfT-sO.js";import"./useMergedRef-Sq_-37Z2.js";import"./LiteralField-ByeNqWcM.js";import"./Literal-CVdPwyWB.js";import"./FieldHolderParts-BcMHbRsv.js";import"./actionIcons-Dryi3mvj.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./Link-BCdmpf_v.js";import"./Tag-B4ZYehlf.js";import"./TabStrip-ALnV2Nc1.js";import"./InvalidMark-RZXAb6dB.js";import"./Text-DrCnfOFi.js";import"./CollapseButton-A-71um4s.js";import"./useLoadingDelay-PT1Kteh6.js";import"./StatusMessage-BeQ29ZGG.js";import"./FormMessages-CbK693F7.js";import"./Group-D9gpIs2C.js";import"./ChoiceMenu-CuebbtbM.js";import"./Popover-DolNIVHu.js";import"./SearchField-7MyBOxfD.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./Toolbar-McXa1XMa.js";import"./SessionEndedMessage-Cp1xEhTt.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-B1nOA26F.js";import"./ErrorText-DNvNbdv_.js";import"./HtmlReadonlyField-pVUpdADS.js";import"./FieldHolder-BLXIj-E4.js";import"./Tip-BXVMoWm1.js";import"./ServerHtmlField-DT8MXLka.js";import"./ChromeFormAction-BRMETlf8.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-D3-Eg4Id.js";import"./MoneyField-C7LWYUuX.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-K7U-3W3d.js";import"./TabItem-DYnJav9I.js";import"./Textarea-DXrhbx71.js";import"./TextInput-qQUueTPz.js";import"./NumberField-Dy0D9UeA.js";import"./HiddenField-Lj7Gyqbr.js";import"./DateField-Coj2h5au.js";import"./TimeField-CTM79Yew.js";import"./DatetimeField-BIOUg63b.js";import"./CheckboxField-CLQDBI8C.js";import"./Checkbox-CAlaWl19.js";import"./SingleSelectField-COLQQNA0.js";import"./Select-BHaZkZBY.js";import"./OptionsetField-BeIhZxeA.js";import"./RadioGroup-BvBMRqrz.js";import"./ChoiceGroup-5Jpcq3BG.js";import"./CheckboxSetField-Bd73Gfqk.js";import"./CheckboxGroup-DFMDKOn2.js";import"./PermissionCheckboxSetField-lvpa6uA7.js";import"./ListboxField-BqhRP68e.js";import"./Combobox-izfdn-13.js";import"./ReadonlyField-BGVOF9o5.js";import"./LookupField-ChlPCmxf.js";import"./HeaderField-BkxiZKA3.js";import"./LabelField-7leslTFX.js";import"./StandaloneLabel-BEns2Uyj.js";import"./CompositeField-DZi2LOjk.js";import"./FieldGroup-DlUIBUWe.js";import"./ToggleCompositeField-n1L-UCO_.js";import"./Disclosure-D0lEnyrY.js";import"./Tabs-C3P0LAJQ.js";import"./MenuField-BMPnn-p5.js";import"./DataTable-CQC8iMqW.js";import"./Card-CbEmIYHW.js";import"./Pagination-DUdCe2lT.js";import"./TagList-G0JEw7xf.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-CeiLP6Ad.js";/* empty css               */import"./useListLoading-DiGqdgk_.js";import"./RowActions-B6tcZzLf.js";import"./ActionMenu-C1gIhOxn.js";import"./RecordRow-CgS7ff6W.js";import"./VersionedBadge-C4yuRHFS.js";const r="admin/taxonomy/EditForm/field/terms",D=`${r}/SearchForm/schema`,u=(e,t,o)=>({id:e,title:t,cells:{Name:{value:t},TypeName:{value:o}},actions:[{type:"link",name:"edit",title:"Edit",url:`${k()}${r}/item/${e}/edit`,icon:"edit"},{type:"action",name:"deleterecord",title:"Delete",method:"POST",url:`${r}/actions/deleterecord`,args:{RecordID:e},confirm:"Are you sure you want to delete this record?",icon:"trash"}]}),m={grid:{name:"terms",title:null,modelClass:"TaxonomyTerm",pluralName:"Taxonomy terms",readonly:!1,layout:"table",links:{self:`${r}/rows`}},columns:[{name:"Name",title:"Name",sortable:!0,actions:!1,cell:null},{name:"TypeName",title:"Type name",sortable:!0,actions:!1,cell:null},{name:"Actions",title:null,sortable:!1,actions:!0,cell:null}],rows:[u(1,"Animals","Category"),u(2,"Birds","Category"),u(3,"Kea","Species"),u(4,"Tui","Species"),u(5,"Kiwi","Species")],sort:[{field:"Name",direction:"asc"}],filter:{searchField:"q",schemaUrl:D,placeholder:'Search "Taxonomy terms"',values:{},active:!1,fields:[]},pagination:{page:1,pageSize:20,totalCount:5,totalPages:1},bulkActions:[],slots:{},emptyText:"No taxonomy terms found"},R=(e,t)=>({name:`Search__${e}`,id:`Form_SearchForm_Search__${e}`,type:"text",schemaType:"Text",component:null,title:t,readOnly:!1,disabled:!1,data:[]}),X={id:D,schema:{fields:[R("q","General search"),R("Name","Name"),R("TypeName","Type name")]},state:{fields:[]}},rr={title:"Chrome/Grid/GridTable",component:V,decorators:[K],parameters:{layout:"fullscreen",chrome:{path:"/taxonomy",responses:{[`${r}/rows`]:{body:m},[D]:{body:X}}},docs:{description:{component:"A GridField grid over the rows endpoint: the toolbar with the search box and its search options button, the table and the pager. The search options button opens the filter panel over the rows, below the search box and lined up with its end."}}},args:{id:"Form_EditForm_terms",name:"terms",title:null,rowsUrl:`${r}/rows`,toolbar:"control",showFirstLoad:!1,onFirstLoad:()=>{}}},f={},F={parameters:{chrome:{responses:{[`${r}/rows`]:{body:{...m,pagination:{page:2,pageSize:5,totalCount:14,totalPages:3}}}}}}},g={parameters:{chrome:{responses:{[`${r}/rows`]:{body:{...m,pagination:{page:2,pageSize:5,totalCount:14,totalPages:3}}},[`${r}/rows?page[number]=3`]:{body:m,delay:1/0}}}},play:async({canvasElement:e})=>{(await a(()=>e.querySelector('[aria-label="Next page"]'),"the next page button")).click(),await a(()=>e.querySelector(".chrome-grid__status")?.textContent,"the loading status")}},j={after:[{component:"GridField.ExportButton",props:{label:"Export to CSV",url:`${r}/rows/export`}},{component:"GridField.PrintButton",props:{label:"Print",url:`${r}/rows/print`}}]},h={parameters:{chrome:{responses:{[`${r}/rows`]:{body:{...m,slots:j,pagination:{page:2,pageSize:5,totalCount:14,totalPages:3}}}}}}},S={play:async({canvasElement:e})=>{(await a(()=>e.querySelector('button[aria-label="Search options"]'),"the search options button")).click(),await a(()=>e.ownerDocument.querySelector("#Form_EditForm_terms_filters input"),"the open filter panel")}},E={parameters:{chrome:{path:"/taxonomy?grid[terms][filter][Name]=K&grid[terms][filter][TypeName]=Species"},docs:{description:{story:"The applied filters as removable tags under the toolbar, while the filter panel is closed."}}}},s="admin/global-content/blocks/EditForm/field/blocks",M=[{id:11,title:"Opening quote",type:"Content",icon:"font-icon-block-content",summary:"Kia ora koutou katoa, nau mai haere mai ki tō mātou paetukutuku.",status:"draft"},{id:12,title:"Our team",type:"Banner",icon:"font-icon-block-banner",summary:"He tino rawe nga poraka ihirangi, ka whakawhirinakihia puta noa i Aotearoa me te Ao.",status:null},{id:13,title:"Contact form",type:"Form",icon:"font-icon-block-form",summary:null,status:"modified"},{id:14,title:"Footer links",type:"Content",icon:"font-icon-block-content",summary:"Find us on social media.",status:null}],J=e=>[{type:"link",name:"edit",title:"Edit",url:`${k()}${s}/item/${e}/edit`,icon:"edit"},{type:"action",name:"deleterecord",title:"Delete",method:"POST",url:`${s}/actions/deleterecord`,args:{RecordID:e},confirm:"Are you sure you want to delete this record?",icon:"trash"}],L={grid:{name:"blocks",title:null,modelClass:"DNADesign\\Elemental\\Models\\BaseElement",pluralName:"Blocks",readonly:!1,layout:"rows",links:{self:`${s}/rows`}},columns:[{name:"GlobalContentEditorPreview",title:"Summary",sortable:!1,actions:!1,cell:null},{name:"Actions",title:null,sortable:!1,actions:!0,cell:null}],rows:M.map(e=>({id:e.id,title:e.title,cells:{},actions:J(e.id),display:{icon:e.icon,iconLabel:e.type,summary:e.summary,thumbnail:null,status:e.status}})),sort:[],filter:null,pagination:{page:1,pageSize:20,totalCount:M.length,totalPages:1},bulkActions:[],slots:{},emptyText:"No items found"},n={args:{id:"Form_EditForm_blocks",name:"blocks",rowsUrl:`${s}/rows`},parameters:{chrome:{path:"/global-content",responses:{[`${s}/rows`]:{body:L}}}}},$={args:n.args,parameters:{chrome:{path:"/global-content",responses:{[`${s}/rows`]:{body:{...L,pagination:{page:2,pageSize:4,totalCount:10,totalPages:3}}}}}}},p="admin/pages/edit/EditForm/57/field/Submissions",z=`${p}/FilterForm/schema`,q=(e,t,o)=>({id:e,title:`Submission ${e}`,cells:{"Created.Nice":{value:t},EnquiryName:{value:o}},actions:[{type:"link",name:"edit",title:"Edit",url:`${k()}${p}/item/${e}/edit`,icon:"edit"},{type:"action",name:"deleterecord",title:"Delete",method:"POST",url:`${p}/actions/deleterecord`,args:{RecordID:e},confirm:"Are you sure you want to delete this record?",icon:"trash"}]}),Q={grid:{name:"Submissions",title:null,modelClass:"SilverStripe\\UserForms\\Model\\Submission\\SubmittedForm",pluralName:"Submitted Forms",readonly:!1,layout:"table",links:{self:`${p}/rows`}},columns:[{name:"Created.Nice",title:"Created",sortable:!0,actions:!1,cell:null},{name:"EnquiryName",title:"Your name",sortable:!1,actions:!1,cell:null},{name:"Actions",title:null,sortable:!1,actions:!0,cell:null}],rows:[q(30,"10/12/2026 9:15am","Aroha"),q(29,"8/12/2026 2:40pm","Ben"),q(28,"5/12/2026 11:05am","Aroha")],sort:[],filter:{searchField:null,schemaUrl:z,placeholder:"",values:{},active:!1,fields:[]},pagination:{page:1,pageSize:25,totalCount:3,totalPages:1},bulkActions:[],slots:{},emptyText:"No items found"},y=(e,t,o,A="text")=>({name:e,id:`Form_FilterForm_${e}`,type:A,schemaType:o,component:null,title:t,readOnly:!1,disabled:!1,data:[]}),W=(e,t,o)=>({...y(e,t,"Structural"),component:"FieldGroup",children:o}),Z={id:z,schema:{fields:[W("Fieldvalue","Field value",[y("FieldNameFilter","Field","SingleSelect"),y("FieldValue","Value","Text")]),W("Created","Created",[y("StartFilter","From","Date","date"),y("EndFilter","Till","Date","date")])]},state:{fields:[{name:"FieldNameFilter",id:"Form_FilterForm_FieldNameFilter",value:"",source:[{value:"EnquiryName",title:"Your name"},{value:"EnquiryEmail",title:"Email address"}]}]}},O=(e="/pages")=>({chrome:{path:e,responses:{[`${p}/rows`]:{body:Q},[z]:{body:Z}}}}),i={args:{id:"Form_EditForm_Submissions",name:"Submissions",rowsUrl:`${p}/rows`,toolbar:"button"},parameters:{...O(),docs:{description:{story:"A filter form without a general search field, as the submissions of a user defined form have: the search options button stands alone, named Filter."}}}},C={args:i.args,parameters:O(),play:async({canvasElement:e})=>{(await a(()=>[...e.querySelectorAll("button")].find(t=>t.textContent==="Filter"),"the Filter button")).click(),await a(()=>e.ownerDocument.querySelector("#Form_EditForm_Submissions_filters input"),"the open filter panel")}},v={args:i.args,parameters:O("/pages?grid[Submissions][filter][FieldNameFilter]=EnquiryName&grid[Submissions][filter][FieldValue]=Aroha&grid[Submissions][filter][StartFilter]=2026-12-01&grid[Submissions][filter][EndFilter]=2026-12-11")},c="admin/pages/edit/EditForm/57/field/Fields",P=(e,t,o)=>({id:e,title:t,cells:{Title:{value:t},ClassName:{value:o}},actions:[{type:"link",name:"edit",title:"Edit",url:`${k()}${c}/item/${e}/edit`,icon:"edit"}]}),B={grid:{name:"Fields",title:null,modelClass:"SilverStripe\\UserForms\\Model\\EditableFormField",pluralName:"Editable Form Fields",readonly:!1,layout:"table",links:{self:`${c}/rows`},sortable:{url:`${c}/rows/reorder`,immediate:!0}},columns:[{name:"Title",title:"Title",sortable:!1,actions:!1,cell:null},{name:"ClassName",title:"Field type",sortable:!1,actions:!1,cell:null},{name:"Actions",title:null,sortable:!1,actions:!0,cell:null}],rows:[P(11,"Your name","Text Field"),P(12,"Email address","Email Field"),P(13,"Phone","Text Field"),P(14,"Message","Text Field")],sort:[],filter:null,pagination:null,bulkActions:[],slots:{},emptyText:"No items found"},G=e=>({chrome:{path:"/pages",responses:{[`${c}/rows`]:{body:B},[`${c}/rows/reorder`]:e}}});async function H(e,t,o,A){const I=await a(()=>e.querySelector(`button[aria-label="Reorder ${t}"]`),`the handle of ${t}`),w=I.getBoundingClientRect(),U=d=>({bubbles:!0,isPrimary:!0,button:0,pointerId:1,clientX:w.x+w.width/2,clientY:w.y+w.height/2+d});I.dispatchEvent(new PointerEvent("pointerdown",U(0)));for(let d=1;d<=10;d+=1)e.ownerDocument.dispatchEvent(new PointerEvent("pointermove",U(o*d/10))),await new Promise(Y=>requestAnimationFrame(Y));A&&e.ownerDocument.dispatchEvent(new PointerEvent("pointerup",U(o)))}const l={args:{id:"Form_EditForm_Fields",name:"Fields",rowsUrl:`${c}/rows`,toolbar:"none"},parameters:{...G({body:B,delay:1/0}),docs:{description:{story:"A grid whose rows the member can reorder: each row starts with a drag handle. A drop shows the new order at once and posts it."}}}},_={args:l.args,parameters:G({body:B,delay:1/0}),play:async({canvasElement:e})=>H(e,"Message",-90,!1)},T={args:l.args,parameters:G({status:403,body:{message:"You cannot reorder these records"}}),play:async({canvasElement:e})=>H(e,"Message",-90,!0)},x={parameters:{chrome:{responses:{[`${r}/rows`]:{body:{...m,rows:[],pagination:{page:1,pageSize:20,totalCount:0,totalPages:0}}}}}}},N={parameters:{chrome:{responses:{[`${r}/rows`]:{status:500,body:{message:"The server could not read the rows"}}}}}},b={args:n.args,parameters:{chrome:{path:"/global-content",responses:{[`${s}/rows`]:{body:{...L,rows:[],pagination:{page:1,pageSize:20,totalCount:0,totalPages:0}}}}}}},or=["Default","SeveralPages","LoadingNextPage","SlotsBelow","SearchOptionsOpen","FiltersApplied","ContentLibraryRows","ContentLibraryRowsSeveralPages","FilterFormWithoutSearch","FilterFormWithoutSearchOpen","FilterFormWithoutSearchApplied","SortableRows","SortableRowsDragging","SortableRowsRefused","Empty","LoadFailed","ContentLibraryRowsEmpty"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:"{}",...f.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          body: {
            ...rows,
            pagination: {
              page: 2,
              pageSize: 5,
              totalCount: 14,
              totalPages: 3
            }
          }
        }
      }
    }
  }
}`,...F.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          body: {
            ...rows,
            pagination: {
              page: 2,
              pageSize: 5,
              totalCount: 14,
              totalPages: 3
            }
          }
        },
        [\`\${gridUrl}/rows?page[number]=3\`]: {
          body: rows,
          delay: Infinity
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLElement>('[aria-label="Next page"]'), 'the next page button')).click();
    await waitFor(() => canvasElement.querySelector('.chrome-grid__status')?.textContent, 'the loading status');
  }
}`,...g.parameters?.docs?.source},description:{story:"The next page is still loading, so the status line says so beside the pager, in the footer row.",...g.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          body: {
            ...rows,
            slots: below,
            pagination: {
              page: 2,
              pageSize: 5,
              totalCount: 14,
              totalPages: 3
            }
          }
        }
      }
    }
  }
}`,...h.parameters?.docs?.source},description:{story:"The buttons in the slots below the table end the grid on its line, after the pager.",...h.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLButtonElement>('button[aria-label="Search options"]'), 'the search options button')).click();
    await waitFor(() => canvasElement.ownerDocument.querySelector('#Form_EditForm_terms_filters input'), 'the open filter panel');
  }
}`,...S.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      path: '/taxonomy?grid[terms][filter][Name]=K&grid[terms][filter][TypeName]=Species'
    },
    docs: {
      description: {
        story: 'The applied filters as removable tags under the toolbar, while the filter panel is closed.'
      }
    }
  }
}`,...E.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_blocks',
    name: 'blocks',
    rowsUrl: \`\${libraryUrl}/rows\`
  },
  parameters: {
    chrome: {
      path: '/global-content',
      responses: {
        [\`\${libraryUrl}/rows\`]: {
          body: libraryRows
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: ContentLibraryRows.args,
  parameters: {
    chrome: {
      path: '/global-content',
      responses: {
        [\`\${libraryUrl}/rows\`]: {
          body: {
            ...libraryRows,
            pagination: {
              page: 2,
              pageSize: 4,
              totalCount: 10,
              totalPages: 3
            }
          }
        }
      }
    }
  }
}`,...$.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_Submissions',
    name: 'Submissions',
    rowsUrl: \`\${submissionsUrl}/rows\`,
    toolbar: 'button'
  },
  parameters: {
    ...submissionsParameters(),
    docs: {
      description: {
        story: 'A filter form without a general search field, as the submissions of a user defined form have: the search options button stands alone, named Filter.'
      }
    }
  }
}`,...i.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: FilterFormWithoutSearch.args,
  parameters: submissionsParameters(),
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => [...canvasElement.querySelectorAll('button')].find(button => button.textContent === 'Filter'), 'the Filter button')).click();
    await waitFor(() => canvasElement.ownerDocument.querySelector('#Form_EditForm_Submissions_filters input'), 'the open filter panel');
  }
}`,...C.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: FilterFormWithoutSearch.args,
  parameters: submissionsParameters('/pages?grid[Submissions][filter][FieldNameFilter]=EnquiryName&grid[Submissions][filter][FieldValue]=Aroha&grid[Submissions][filter][StartFilter]=2026-12-01&grid[Submissions][filter][EndFilter]=2026-12-11')
}`,...v.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_Fields',
    name: 'Fields',
    rowsUrl: \`\${fieldsUrl}/rows\`,
    toolbar: 'none'
  },
  parameters: {
    ...formFieldsParameters({
      body: formFields,
      delay: Infinity
    }),
    docs: {
      description: {
        story: 'A grid whose rows the member can reorder: each row starts with a drag handle. A drop shows the new order at once and posts it.'
      }
    }
  }
}`,...l.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: SortableRows.args,
  parameters: formFieldsParameters({
    body: formFields,
    delay: Infinity
  }),
  play: async ({
    canvasElement
  }) => dragHandle(canvasElement, 'Message', -90, false)
}`,..._.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: SortableRows.args,
  parameters: formFieldsParameters({
    status: 403,
    body: {
      message: 'You cannot reorder these records'
    }
  }),
  play: async ({
    canvasElement
  }) => dragHandle(canvasElement, 'Message', -90, true)
}`,...T.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          body: {
            ...rows,
            rows: [],
            pagination: {
              page: 1,
              pageSize: 20,
              totalCount: 0,
              totalPages: 0
            }
          }
        }
      }
    }
  }
}`,...x.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          status: 500,
          body: {
            message: 'The server could not read the rows'
          }
        }
      }
    }
  }
}`,...N.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: ContentLibraryRows.args,
  parameters: {
    chrome: {
      path: '/global-content',
      responses: {
        [\`\${libraryUrl}/rows\`]: {
          body: {
            ...libraryRows,
            rows: [],
            pagination: {
              page: 1,
              pageSize: 20,
              totalCount: 0,
              totalPages: 0
            }
          }
        }
      }
    }
  }
}`,...b.parameters?.docs?.source},description:{story:"The empty text of the rows layout ends the grid on its line.",...b.parameters?.docs?.description}}};export{n as ContentLibraryRows,b as ContentLibraryRowsEmpty,$ as ContentLibraryRowsSeveralPages,f as Default,x as Empty,i as FilterFormWithoutSearch,v as FilterFormWithoutSearchApplied,C as FilterFormWithoutSearchOpen,E as FiltersApplied,N as LoadFailed,g as LoadingNextPage,S as SearchOptionsOpen,F as SeveralPages,h as SlotsBelow,l as SortableRows,_ as SortableRowsDragging,T as SortableRowsRefused,or as __namedExportsOrder,rr as default};
