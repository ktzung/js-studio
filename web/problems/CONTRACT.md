# Problem lesson contract

ES module part-a.js exports PROBLEMS (p01…p32); part-b.js exports PROBLEMS (p33…p60). Modules must be importable by Node, no DOM at import. Use factory helpers inside your owned module when helpful; resulting JS must be complete standalone Vanilla JS, not calls to platform functions.

Every object:

```js
{
 id:'p13',slug:'my-notes',number:13,title:'Quản lý ghi chú cá nhân',level:1,
 description:'One sentence',estimatedTime:25,prerequisites:['p01'],
 realWorldProblem:'Specific situation, input, goal.',
 learningOutcomes:['Observable ability', '...'],
 crudType:'dom', // dom | memory | storage | api; level0 is dom but crudOperations can be subset
 crudOperations:[{operation:'CREATE',action:'...',input:'...',result:'...',element:'#...',event:'click',handler:'themGhiChu',test:'...'}, /* READ, UPDATE, DELETE for 13–60 */],
 domConcepts:['getElementById','createElement'],languageConcepts:['function','string'],
 foundationIds:['f-functions'],
 uiElements:[{id:'noi-dung',tag:'input',role:'Nội dung người dùng nhập',description:'...'}],
 eventMappings:[{element:'#nut-them',event:'click',handler:'themGhiChu',result:'...'}],
 step1:{explanation:'Explain actual elements and selectors',focus:['noi-dung','nut-them']},
 step2:{explanation:'Explain actual event and reference vs invocation',focus:['themGhiChu']},
 step3:{explanation:'Explain actual handlers, input validation and state updates',focus:['function themGhiChu']},
 html:'indented BODY FRAGMENT with semantic accessible labels (no scripts)',css:'optional lesson CSS',
 js:'full solution source with comments // Bài toán: ...\n// STEP 1: SELECT...\n...\n// STEP 2: LISTEN...\n...\n// STEP 3: HANDLE...\nfunction namedHandler() {...}',
 starterCode:'valid incomplete JS (comment TODO or deliberate broken handler); must fail tests',
 brokenCode:'valid deliberately broken JS; must fail tests',
 practiceTasks:['specific guided edit tied to starter','...'],
 challenges:[{title:'...',task:'specific independent variation',criteria:['...','...']}],
 commonMistakes:[{step:1,symptom:'...',cause:'...',diagnose:'...',hint:'...',fix:'...'}, /* 2+ */],
 checks:[{question:'...',options:['...','...','...','...'],answer:0,explanation:'...'}, /* exactly3 */],
 testCases:[{name:'CREATE: ...',step:3,category:'crud',actions:[{type:'input',selector:'#noi-dung',value:'...'}, {type:'click',selector:'#nut-them'}],expect:[{selector:'#khu-vuc',includes:'...'}]}, ...],
 assessmentRubric:[{criterion:'STEP 1 — SELECT',points:20,mode:'teacher',detail:'...'}, ...],
 checklist:['Concrete required behavior','...'],relatedLessons:['p01'],
 glossaryReferences:['getElementById','addEventListener','textContent'],
 teacherNotes:{sequence:['...'],questions:['...'],extension:'...'},
 storage:false, mockApi:false // true ONLY p58 storage; mockApi true p59/p60
}
```

Rubric points 20 SELECT +20 LISTEN +40 HANDLE/CRUD +10 validation +10 readability =100. Only claim auto points actually demonstrated by behavior; structure/readability require teacher. Tests are sequential in one fresh iframe, so later tests see previous state; restore inputs when needed. Runner supports click,input/change,submit,key,wait(ms<=2000); expect selector with count/text/includes/value/attr/classes/visible/css. Include actions verifying empty/whitespace, create two records and targeted update/delete (when collection), plus distinctive domain behavior. Do not test source-string equality. Avoid alert/confirm/prompt and external URLs/images. Example img may use data: SVG or safely reject nondata avatar URL.

12 warmups target 5–20 JS lines; p13–20 single entity CRUD 25–60, collections40–100+ when justified. p01–p20 use getElementById, named functions, no arrow functions, no early class/destructure/spread. Dynamic item listeners can be attached inside named create function with explanation. Prioritize textContent/createElement; never innerHTML interpolating user text. Have at least one meaningful domain feature/test per lesson beyond renaming entity. p13 My Notes is vertical slice: single note create/read/edit/delete, reject blank, no overwrite on duplicate create; p21 multi-item Todo introduces collection; p57 array/object data state; p58 native localStorage API in solution; p59/60 native fetch in solution with mock layer configured by platform.

API adapter contract: fetch('/students'|'/products', {method:'GET'|'POST'|'PATCH'|'PUT'|'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify(obj)}) paths /students/id and /products/id. Response .ok/.status/.json(). POST creates {id,...body}; PUT/PATCH updates; DELETE removes. GET query ?fail=1 rejects (network), ?status=500 returns500. async tests wait300 afterclick. Native fetch replaced only in mockApi sandbox; exported mock-api.js uses identical adapter. Explain clearly this is REST simulation, not a real backend. Storage adapter: native localStorage usage in p58; platform replaces API with isolated persistent lesson namespace, export uses real API. All other lessons cannot read parent data.
```
