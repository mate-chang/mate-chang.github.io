/* M.A.T.E. Lab - Korean translation layer.
   The pages are written in English. When a visitor picks 한국어 (localStorage 'lang'='ko'),
   every text node / label whose exact English text is in KO is swapped for Korean.
   Paper titles, journal names and citations are not in KO, so they stay in English.
   To translate new text: add  'English text':'한국어'  below. */
(function(){
const KO={
// header / footer
'Materials Analysis using Transmission Electron-microscopy':'투과전자현미경 기반 소재 분석 연구실',
'Home':'홈','Research Library':'연구 라이브러리','Research':'연구 라이브러리','People':'구성원','Gallery':'갤러리','News':'소식','Menu':'메뉴',
'M.A.T.E. Lab home':'M.A.T.E. Lab 홈','Main':'주 메뉴',
'Switch to dark background':'어두운 배경으로 보기','Switch to light background':'밝은 배경으로 보기',
'Korea Institute of Science and Technology (KIST)':'한국과학기술연구원 (KIST)',
'Visit':'찾아오시는 길','L3424, 5 Hwarang-ro 14-gil, Seongbuk-gu,':'서울특별시 성북구 화랑로14길 5,','Seoul 02792, Republic of Korea':'KIST L3424 (우편번호 02792)',
'Contact':'연락처','P.I. Dr. Hye Jung Chang:':'책임연구원 장혜정:','Student representative:':'학생 대표:',
'© 2026 M.A.T.E. Lab, KIST. Images are the lab’s own TEM data unless noted.':'© 2026 M.A.T.E. Lab, KIST. 별도 표기가 없는 이미지는 모두 연구실이 직접 얻은 TEM 데이터입니다.',
'Close':'닫기','Previous':'이전','Next':'다음',

// home
'M.A.T.E. Lab · Materials Analysis using Transmission Electron-microscopy · KIST':'M.A.T.E. Lab · 투과전자현미경 기반 소재 분석 연구실 · KIST',
'Seeing materials at work, atom by atom.':'작동하는 소재를 원자 단위로 봅니다.',
'Watching materials live, fail, and evolve, atom by atom.':'원자 하나부터, 소재가 작동하고/무너지고/진화하는 순간을 보다.',
'We use advanced transmission electron microscopy to follow energy and electronic materials as they operate, degrade, and transform. With operando TEM, we watch them change in real time under high-temperature electrochemical conditions, revealing how atomic- and nanoscale structure correlates with device performance and failure.':'첨단 투과전자현미경으로 에너지·전자 소재가 작동하고, 열화되고, 변하는 과정을 따라갑니다. operando TEM으로 고온 전기화학 조건에서 일어나는 변화를 실시간으로 관찰하고, 원자·나노 수준의 구조와 소자의 성능 및 고장 사이의 상관관계를 규명합니다.',
'We use advanced transmission electron microscopy to uncover how the nanostructure of energy and electronic materials governs their properties. Our focus is operando TEM: watching materials change in real time under high-temperature electrochemical reactions.':'첨단 투과전자현미경(TEM)으로 에너지·전자 소재의 나노구조가 물성을 어떻게 결정하는지 밝힙니다. 특히 고온 전기화학 반응 중에 소재가 변하는 모습을 실시간으로 관찰하는 operando TEM 연구에 집중하고 있습니다.',
'Explore our research':'연구 둘러보기','Join the lab':'연구실 지원하기',
'In-situ TEM movie recorded in our lab (3× speed)':'연구실에서 촬영한 in-situ TEM 영상 (3배속)',
'In-situ TEM movie recorded in our lab':'연구실에서 촬영한 in-situ TEM 영상',
'publications':'논문','years of research':'연구 기간','patent families':'특허 패밀리',
'What we study':'연구 분야',
'Through the lens of the electron microscope, we uncover the structural origins of how materials behave, from energy conversion to magnetism and beyond. Each area links to our papers in the Research Library.':'전자현미경이라는 렌즈로, 에너지 변환에서 자성까지 소재가 보여 주는 다양한 물성의 구조적 기원을 밝힙니다. 각 분야를 누르면 연구 라이브러리의 관련 논문으로 이어집니다.',
'Fuel cells & electrolysis':'연료전지·수전해',
'Operando TEM of solid oxide cells: how electrodes and interfaces degrade while the cell runs.':'고체산화물 셀의 operando TEM: 셀이 작동하는 동안 전극과 계면이 어떻게 열화되는지 관찰합니다.',
'Papers in this area →':'이 분야 논문 보기 →',
'Magnetism & spin textures':'자성·스핀 텍스처',
'Lorentz TEM and DPC imaging of skyrmions and magnetic defects.':'로렌츠 TEM과 DPC 이미징으로 스커미온과 자성 결함을 관찰합니다.',
'Ferroelectrics & oxide interfaces':'강유전체·산화물 계면',
'Atomic-resolution STEM of polarization, domains and 2D electron gases at oxide interfaces.':'원자 분해능 STEM으로 산화물 계면의 분극, 도메인, 2차원 전자가스를 분석합니다.',
'High-entropy alloys & metallic glasses':'고엔트로피 합금·비정질 합금',
'Precipitates, ordering and deformation in complex alloys at the atomic scale.':'복잡 조성 합금의 석출, 규칙화, 변형 거동을 원자 단위로 분석합니다.',
'Graphene, 2D & thermoelectrics':'그래핀·2차원 소재·열전 소재','Atmospheric particle analysis':'대기 입자 분석','SEM-EDS and TEM of fine dust and airborne particles: where they come from and what they are made of.':'SEM-EDS와 TEM으로 미세먼지와 대기 입자의 출처와 성분을 분석합니다.',
'Grain boundaries, defects and atomic structure of low-dimensional and energy materials.':'저차원 소재와 에너지 소재의 결정립계, 결함, 원자 구조를 분석합니다.',
'Electron microscopy methods':'전자현미경 분석법 개발',
'New TEM, FIB and SEM techniques, electron-beam patterning and machine learning for image analysis.':'새로운 TEM·FIB·SEM 기법, 전자빔 패터닝, 머신러닝 기반 이미지 분석을 개발합니다.',
'From our microscopes':'연구실 현미경으로 본 세계',
'Images recorded by lab members and published in our papers.':'연구실 구성원이 직접 촬영하고 논문에 실은 이미지입니다.',
'LaAlO₃/SrTiO₃ heterostructure. Applied Microscopy 51, 1 (2021)':'LaAlO₃/SrTiO₃ 이종구조. Applied Microscopy 51, 1 (2021)',
'CVD graphene grain map by dark-field TEM. Applied Microscopy 45 (2015)':'암시야 TEM으로 얻은 CVD 그래핀 결정립 지도. Applied Microscopy 45 (2015)',
'Magnetic defects in Nd₂Fe₁₄B. Materials Today Quantum 4, 100017 (2024)':'Nd₂Fe₁₄B의 자성 결함. Materials Today Quantum 4, 100017 (2024)',
'High-entropy alloy, high-resolution TEM':'고엔트로피 합금의 고분해능 TEM 이미지',
'Bi₂Te₃ at atomic resolution':'원자 분해능으로 본 Bi₂Te₃',
'“NANO” written with an electron beam. RSC Advances 7, 40279 (2017)':'전자빔으로 쓴 “NANO”. RSC Advances 7, 40279 (2017)',
'Previous image':'이전 이미지','Next image':'다음 이미지','TEM image gallery':'TEM 이미지 갤러리',
'All news':'전체 소식',
'We welcome graduate students and postdocs who want to see materials at work, atom by atom, with in-situ and operando TEM. Positions are available through KIST and the University of Science and Technology (UST).':'in-situ·operando TEM으로 작동하는 소재를 원자 단위로 들여다보고 싶은 대학원생과 박사후연구원을 환영합니다. KIST와 과학기술연합대학원대학교(UST)를 통해 지원할 수 있습니다.',
'We welcome graduate students and postdocs who want to see materials at work, atom by atom, with in-situ and operando TEM. Positions through KIST and the University of Science and Technology (UST).':'in-situ·operando TEM으로 작동하는 소재를 원자 단위로 들여다보고 싶은 대학원생과 박사후연구원을 환영합니다. KIST와 과학기술연합대학원대학교(UST)를 통해 지원할 수 있습니다.',
'Write to Dr. Hye Jung Chang':'장혜정에게 문의하기','Contact Dr. Hye Jung Chang':'장혜정에게 문의하기',
'Current students: start with the':'재학생은 먼저','reading paths':'추천 읽기 순서부터 보세요',

// home (new layout)
'Latest highlight':'최신 연구 하이라이트','More highlights →':'하이라이트 더 보기 →',
'Advanced Science · 2026 · Journal cover':'Advanced Science · 2026 · 저널 표지',
'When the air supply to a solid oxide fuel cell is cut, even briefly, the air electrode can fail catastrophically. We traced the mechanism down to the nanoscale with electron microscopy and showed how to mitigate it.':'고체산화물 연료전지에 공기 공급이 잠깐만 끊겨도 공기극이 급격히 망가질 수 있습니다. 전자현미경으로 그 메커니즘을 나노 스케일까지 추적하고, 이를 줄이는 방법을 제시했습니다.',
'SEM and EDS maps of a degraded solid oxide fuel cell air electrode':'열화된 고체산화물 연료전지 공기극의 SEM·EDS 지도',
'Lab at a glance':'숫자로 보는 연구실','granted patents (8 KR, 3 US)':'등록 특허 (국내 8, 미국 3)',
'Latest news':'최신 소식','All news →':'전체 소식 보기 →',
'We welcome people who want to see materials at work, atom by atom, with in-situ and operando TEM.':'in-situ·operando TEM으로 작동하는 소재를 원자 단위로 들여다보고 싶은 분을 환영합니다.',
'Graduate students':'대학원생','· M.S. and Ph.D. through UST at KIST':'· UST KIST 스쿨 석사·박사 과정',
'Postdoctoral researchers':'박사후연구원','SEM / FIB':'SEM / FIB','citations':'인용','3D atom probe reconstruction of nanoscale phase separation in a CrFeCoNiCu high-entropy alloy (supplementary movie, CC BY-NC). Materials & Design 259, 114790 (2025)':'CrFeCoNiCu 고엔트로피 합금의 나노 상분리를 보여 주는 3D 원자 탐침 재구성 영상(보조 영상, CC BY-NC). Materials & Design 259, 114790 (2025)','Sample preparation':'시료 준비','3D atom probe':'3D 원자 탐침(atom probe)','Atomic-resolution STEM imaging':'원자 분해능 STEM 이미징',
'Oxide single crystals grown directly on silicon chips':'실리콘 칩 위에 직접 키운 산화물 단결정',
'Published in Materials Today: BEOL-compatible monolithic integration of property-tunable complex oxide single crystals on Si.':'Materials Today 게재: BEOL 공정과 호환되는, 물성 조절이 가능한 복합 산화물 단결정의 Si 위 모놀리식 집적.',
'How nickel nanoparticles exsolve from SrTiO₃':'SrTiO₃에서 니켈 나노입자가 용출되는 과정',
'Published in Solid State Ionics: linking dopant solubility, defects and microstructure to the stability of exsolved Ni catalysts.':'Solid State Ionics 게재: 도펀트 고용도, 결함, 미세구조를 용출 Ni 촉매의 안정성과 연결했습니다.',
'Nanoimprinting changes how Zr-based metallic glass oxidizes':'나노임프린트가 Zr계 금속유리의 산화를 바꾼다',
'Published in Applied Surface Science: nanoimprint-induced structural heterogeneity and the oxidation behavior of Zr-based metallic glass.':'Applied Surface Science 게재: 나노임프린트로 생긴 구조 불균일과 Zr계 금속유리의 산화 거동.',
'Stopping dendritic internal oxidation in nanoimprinted metallic glass':'나노임프린트 금속유리의 수지상 내부 산화 억제',
'Accepted in Materials Today Communications (2027 issue): suppressing dendritic internal oxidation in nanoimprinted Zr-based metallic glass.':'Materials Today Communications 게재(2027년 호): 나노임프린트한 Zr계 금속유리의 수지상 내부 산화를 억제했습니다.',
'Watch materials live, fail, and evolve, atom by atom. We are looking for people who want to follow energy and electronic materials as they operate and degrade, using in-situ and operando transmission electron microscopy.':'원자 하나부터, 소재가 작동하고 열화되고 변하는 순간을 함께 지켜볼 사람을 찾습니다. in-situ·operando 투과전자현미경으로 에너지·전자 소재를 연구하고 싶은 분을 환영합니다.',
'Students who want to do in-depth analytical research with electron microscopy are welcome. Admission is possible through several routes: the UST KIST School, the KIST joint degree program with partner universities, and research trainee positions for students of other universities.':'전자현미경으로 깊이 있는 분석 연구를 하고 싶은 학생을 환영합니다. UST KIST 스쿨, KIST 학연협동과정, 타 대학 학생연구원(연수생) 등 다양한 경로로 합류할 수 있습니다.',
'Ph.D. in materials science, physics or chemistry with TEM research experience (required). Experience with operando TEM or 4D-STEM is a plus.':'재료공학·물리학·화학 박사로 TEM 연구 경험이 필수입니다. operando TEM 또는 4D-STEM 연구 경험이 있으면 우대합니다.',
'We welcome people who want to watch materials live, fail, and evolve, atom by atom, with in-situ and operando TEM.':'in-situ·operando TEM으로 원자 하나부터 소재가 작동하고 열화되고 변하는 순간을 보고 싶은 분을 환영합니다.',
'· M.S. and Ph.D. through UST, KIST joint programs and more':'· UST, KIST 학연협동과정 등 석사·박사 과정',
'· Ph.D. with TEM research experience':'· TEM 연구 경험이 있는 박사',
'· Ph.D. in materials science, physics or chemistry':'· 재료공학·물리학·화학 박사',
'Research interns':'연구 인턴','· hands-on electron microscopy':'· 전자현미경 실습 경험',
'See open positions':'모집 공고 보기',
'Address':'주소','L3424, Korea Institute of Science and Technology (KIST)':'한국과학기술연구원(KIST) L3424',
'5 Hwarang-ro 14-gil, Seongbuk-gu, Seoul 02792':'서울특별시 성북구 화랑로14길 5 (02792)',
'Open in Google Maps ↗':'구글 지도 ↗','Naver Map ↗':'네이버 지도 ↗','·':'·',
'P.I. Dr. Hye Jung Chang':'책임연구원 장혜정','Student representative':'학생 대표',

// news items (shared by home and news)
'US patent granted: filter-sample holder for repeated SEM-EDS analysis':'미국 특허 등록: 반복 SEM-EDS 분석용 필터 시료 홀더',
'US 12,699,060. A dedicated holder that lets the same particulate-matter filter be analysed again and again.':'US 12,699,060. 같은 미세먼지 필터를 여러 번 반복해서 분석할 수 있게 해 주는 전용 홀더입니다.',
'Patent granted: automated SEM-EDS classification of particulate-matter particles':'특허 등록: 자동 SEM-EDS 분석을 이용한 미세먼지 입자 분류',
'Korean patent 10-2992923 classifies individual airborne particles by shape and chemistry.':'국내 특허 10-2992923. 대기 중 입자를 하나하나 형태와 화학 조성으로 분류합니다.',
'Korean patent granted: filter-sample holder for repeated SEM-EDS analysis':'국내 특허 등록: 반복 SEM-EDS 분석용 필터 시료 홀더',
'Why a short air outage can ruin a solid oxide fuel cell':'짧은 공기 공급 중단이 고체산화물 연료전지를 망가뜨리는 이유',
'Published in Advanced Science: mechanisms behind catastrophic SOFC degradation when the air supply is interrupted.':'Advanced Science 게재: 공기 공급이 끊겼을 때 SOFC가 급격히 열화되는 메커니즘을 밝혔습니다.',
'Cover of Advanced Science, issue 3/2026':'Advanced Science 2026년 3호 표지 선정',
'Our cover image shows how solid oxide fuel cells degrade when the air supply is interrupted.':'공기 공급이 중단될 때 고체산화물 연료전지가 열화되는 과정을 표지 이미지로 담았습니다.',
'Software registered: deep-learning dislocation analysis for TEM images':'소프트웨어 등록: 딥러닝 기반 TEM 이미지 전위 분석',
'An automated system that finds and analyses dislocations in TEM images.':'TEM 이미지에서 전위를 자동으로 찾아 분석하는 시스템입니다.',
'Cover of Advanced Science, issue 39/2025':'Advanced Science 2025년 39호 표지 선정',
'Cover of ACS Nano, volume 19, issue 24':'ACS Nano 19권 24호 표지 선정',
'Our nanocatalyst study on interfacial electron transport in high-temperature electrochemical devices is featured on the cover.':'고온 전기화학 소자의 계면 전자 전달을 다룬 나노촉매 연구가 표지에 실렸습니다.',
'Cover artwork in Energy & Environmental Science, volume 17, issue 15':'Energy & Environmental Science 17권 15호 표지 아트워크 선정',
'Featured artwork for our direct imaging of degradation in solid oxide electrolysis cells.':'고체산화물 수전해 셀의 열화를 직접 관찰한 연구가 아트워크로 소개되었습니다.',
'Cover of Journal of Applied Physics, volume 110, number 5':'Journal of Applied Physics 110권 5호 표지 선정',
'In-situ imaging of ferroelectric domain growth by combined scanning probe and STEM.':'주사탐침현미경과 STEM을 결합해 강유전 도메인 성장을 in-situ로 관찰한 연구.',
'Entropy-engineered nanocatalysts: a medium-entropy alloy and oxide nanocomposite for high-temperature CO₂ electrolysis.':'엔트로피 설계 나노촉매: 고온 CO₂ 전기분해를 위한 중엔트로피 합금·산화물 나노복합체.',
'Korean Society of Microscopy spring meeting 2025':'2025 한국현미경학회 춘계학술대회',
'Lab members presented at the 2025 KSM spring conference in Seoul.':'연구실 구성원들이 서울에서 열린 2025 한국현미경학회 춘계학술대회에서 발표했습니다.',
"Dr. Hye Jung Chang receives the Minister's Award":'장혜정, 장관 표창 수상',
'Awarded by the Ministry of Science and ICT, Korea.':'과학기술정보통신부 장관 표창.',
'KIST Person of the Month':'이달의 KIST인상',
'Korea Institute of Science and Technology.':'한국과학기술연구원.',
'Award of Excellence, International Federation of Societies for Microscopy':'국제현미경학회연합(IFSM) 우수상',
'Kim Yong Jin Award, Korean Institute of Metals and Materials':'대한금속·재료학회 김용진상',
'US patent granted: stable skyrmion lattices at high temperature':'미국 특허 등록: 고온에서 안정한 스커미온 격자',
'US 11,393,975 (Korean patent 10-2273708 granted in June 2021).':'US 11,393,975 (국내 특허 10-2273708, 2021년 6월 등록).',
'US patent granted: irradiation-resistant entropy-controlled BCC alloy':'미국 특허 등록: 내조사성 엔트로피 제어 BCC 합금',

// research library
'We use advanced transmission electron microscopy (TEM) to reveal how the nanostructure of energy and electronic materials governs their properties. Our focus is operando TEM: watching materials behave in real time under high-temperature electrochemical reactions. Our work also spans degradation in solid oxide cells, magnetic skyrmions, ferroelectrics and high-entropy alloys.':'첨단 투과전자현미경(TEM)으로 에너지·전자 소재의 나노구조가 물성을 어떻게 결정하는지 밝힙니다. 특히 고온 전기화학 반응 중 소재의 거동을 실시간으로 관찰하는 operando TEM에 집중하며, 고체산화물 셀의 열화, 자기 스커미온, 강유전체, 고엔트로피 합금까지 연구하고 있습니다.',
'Search':'검색','Search titles, materials, techniques, authors':'제목, 소재, 분석 기법, 저자로 검색','Search the library':'라이브러리 검색',
'citations (OpenAlex)':'인용 (OpenAlex)','patent families (11 granted)':'특허 패밀리 (11건 등록)',
'Find a reference':'참고문헌 찾기','New to the lab? Start reading':'처음 오셨나요? 읽기 순서 보기','See what we discover':'주요 연구 성과 보기',
'LaAlO₃/SrTiO₃ heterostructure imaged in our lab. Applied Microscopy 51, 1 (2021)':'연구실에서 촬영한 LaAlO₃/SrTiO₃ 이종구조. Applied Microscopy 51, 1 (2021)',
'Research highlights':'주요 연구 성과','Journal covers':'저널 표지','Read the paper ↗':'논문 보기 ↗','Our work featured on journal covers. Select a cover to open the paper.':'저널 표지에 실린 연구입니다. 표지를 누르면 논문이 열립니다.',
'Selected from papers published in the last five years.':'최근 5년 이내 발표한 논문에서 골랐습니다.',
'Original figures and movies from our papers. Hover to pause.':'논문에 실린 원본 그림과 영상입니다. 마우스를 올리면 멈춥니다.',
'Seeing how electrolysis cells wear out at high temperature':'고온에서 수전해 셀이 닳아 가는 과정을 보다',
'Direct nanoscale imaging of interfacial degradation in solid oxide electrolysis cells under operating conditions.':'작동 조건에서 고체산화물 수전해 셀의 계면 열화를 나노 스케일로 직접 관찰했습니다.',
'Read the paper':'논문 보기',
'Why a short air outage can ruin a fuel cell':'짧은 공기 공급 중단이 연료전지를 망가뜨리는 이유',
'Mechanisms behind catastrophic degradation in SOFCs when air supply is interrupted, and how to mitigate it.':'공기 공급이 끊겼을 때 SOFC가 급격히 열화되는 메커니즘과 이를 막는 방법을 밝혔습니다.',
'Nanocatalysts that steer charge at interfaces':'계면의 전하 흐름을 조절하는 나노촉매',
'Space-charge engineering by nanocatalysts for efficient electron transport in high-temperature devices.':'나노촉매로 공간전하층을 제어해 고온 소자의 전자 전달 효율을 높였습니다.',
'Dense skyrmions that survive the heat':'고온에서도 살아남는 고밀도 스커미온',
'A high-density Néel-type skyrmion phase stabilized at high temperature, imaged with Lorentz TEM.':'고온에서 안정화된 고밀도 Néel형 스커미온 상을 로렌츠 TEM으로 관찰했습니다.',
'Alloys strengthened by ordered L2₁ precipitates':'규칙 L2₁ 석출물로 강화한 합금',
'Designing complex concentrated alloys for high-temperature use through precipitate control.':'석출물 제어로 고온용 복잡 조성 합금(CCA)을 설계했습니다.',
'Machine learning reads atomic images of HfO₂':'머신러닝으로 HfO₂ 원자 이미지 읽기',
'Deep learning recognizes crystal phases and orientations in Y-doped HfO₂ films directly from atomic-resolution STEM images.':'딥러닝이 원자 분해능 STEM 이미지에서 Y 도핑 HfO₂ 박막의 결정상과 방위를 직접 인식합니다.',
'Pause highlights':'자동 넘김 멈추기','Play highlights':'자동 넘김 재생','Open full figure':'원본 그림 열기',
'Lorentz TEM movie of a dense Néel-type skyrmion lattice (2x speed)':'고밀도 Néel형 스커미온 격자의 로렌츠 TEM 영상 (2배속)',
'Research topics':'연구 주제','Choose a topic to filter the library below.':'주제를 고르면 아래 라이브러리가 해당 주제로 걸러집니다.',
'Fuel Cells & Electrolysis':'연료전지·수전해','Metallic Glasses':'비정질 합금','Ferroelectrics & Oxide Heterostructures':'강유전체·산화물 이종구조',
'EM Methods':'전자현미경 분석법','Graphene & 2D Nanomaterials':'그래핀·2차원 나노소재','High-Entropy Alloys':'고엔트로피 합금',
'Magnetism & Spin Textures':'자성·스핀 텍스처','Atmospheric Particle Analysis':'대기 입자 분석','Energy Storage & Thermoelectrics':'에너지 저장·열전 소재',
'Hydrogen':'수소','Other':'기타',
'Filters':'필터','EM Analysis Technique':'전자현미경 분석 기법','In-situ/Operando TEM':'In-situ/operando TEM','Machine learning':'머신러닝',
'Electron-beam patterning':'전자빔 패터닝','P.I. role':'책임연구원 역할','Corresponding':'교신저자','First author':'제1저자','Co-author':'공동저자',
'Year':'연도','to':'~','From year':'시작 연도','To year':'끝 연도','Show':'표시','New since the last site update':'지난 업데이트 이후 새 논문만',
'New only':'새 논문만','Clear all':'모두 해제',
'List':'목록','Timeline':'연도별','Sort':'정렬','Newest':'최신순','Most cited':'인용순',
'New':'새 논문','Copy citation':'인용 복사','Copy BibTeX':'BibTeX 복사','Copy DOI':'DOI 복사','Open access':'오픈 액세스',
'Abstract not available yet.':'아직 초록이 없습니다.','Copied':'복사했습니다','Copy is not allowed here':'여기서는 복사할 수 없습니다',
'Live data could not load; showing the saved list.':'실시간 데이터를 불러오지 못해 저장된 목록을 보여 줍니다.',
'Coloured by each paper’s main topic. Select a year to list its papers.':'논문마다 주요 주제 색으로 표시했습니다. 연도를 누르면 그해 논문이 나옵니다.',
'Patents':'특허',
'Counts cover every filing from the lab. Choose a field to list its published patents and open each one on Google Patents.':'숫자는 연구실의 모든 출원을 기준으로 합니다. 분야를 고르면 공개된 특허 목록이 나오고, 각 특허는 Google Patents에서 열 수 있습니다.',
'patent families filed':'출원 특허 패밀리','granted patents (8 KR, 3 US)':'등록 특허 (국내 8, 미국 3)','applications pending':'심사 중',
'families filed abroad (US/PCT)':'해외 출원 (미국/PCT)','software registration':'소프트웨어 등록','Patent fields':'특허 분야',
'All published':'공개 특허 전체','Registered':'등록','Granted':'등록','Pending':'심사 중',
'Learning paths':'추천 읽기 순서',
'Draft reading orders picked from the library. The P.I. and senior members will revise them.':'라이브러리에서 골라 본 읽기 순서 초안입니다. 책임연구원과 선배 연구원이 다듬을 예정입니다.',
'Microstructural degradation in fuel cells and electrolysis':'연료전지·수전해의 미세구조 열화',
'Metallic glasses and high-entropy alloys':'비정질 합금과 고엔트로피 합금',
'Atomic-resolution STEM of oxides':'산화물의 원자 분해능 STEM',

// people
'The principal investigator, current members and alumni of M.A.T.E. Lab.':'M.A.T.E. Lab의 책임연구원, 현재 구성원, 졸업생을 소개합니다.',
'Principal Investigator':'책임연구원','Dr. Hye Jung Chang':'장혜정','Hye Jung Chang':'장혜정','Dr. Haneul Choi':'최하늘','Dr. Dongho Kim':'김동호','Hyeonhee Yi':'이현희','Ph.D., Materials Science and Engineering, KAIST':'KAIST 신소재공학 박사','M.S., Materials Science and Engineering, KAIST':'KAIST 신소재공학 석사','Proton conducting cells':'양성자 전도성 셀','Jin Hyeong Choi':'최진형',
'Principal Researcher, Center for Hydrogen Energy Materials, KIST':'KIST 수소에너지소재연구센터 책임연구원',
'Associate Professor, Division of Nano Convergence, University of Science and Technology (UST)':'과학기술연합대학원대학교(UST) 나노융합 전공 부교수',
'Dr. Hye Jung Chang is a materials scientist whose research centers on advanced electron microscopy to understand the structure–property relationships of complex materials. She uses operando TEM to investigate electrochemical degradation mechanisms in solid oxide cells under realistic operating conditions. Her broader work includes high-resolution analysis of magnetic skyrmions, ferroelectrics and high-entropy alloys to explore their magnetic, electric and mechanical properties at the nanoscale.':'장혜정 박사는 첨단 전자현미경으로 복잡한 소재의 구조–물성 관계를 밝히는 재료과학자입니다. operando TEM으로 실제 작동 조건에서 고체산화물 셀의 전기화학적 열화 메커니즘을 연구하고 있습니다. 또한 자기 스커미온, 강유전체, 고엔트로피 합금을 고분해능으로 분석해 나노 스케일에서의 자기적·전기적·기계적 특성을 탐구합니다.',
'Hye Jung Chang is a materials scientist whose research centers on advanced electron microscopy to understand the structure–property relationships of complex materials. She uses operando TEM to investigate electrochemical degradation mechanisms in solid oxide cells under realistic operating conditions. Her broader work includes high-resolution analysis of magnetic skyrmions, ferroelectrics and high-entropy alloys to explore their magnetic, electric and mechanical properties at the nanoscale.':'장혜정 박사는 첨단 전자현미경으로 복잡한 소재의 구조–물성 관계를 밝히는 재료과학자입니다. operando TEM으로 실제 작동 조건에서 고체산화물 셀의 전기화학적 열화 메커니즘을 연구하고 있습니다. 또한 자기 스커미온, 강유전체, 고엔트로피 합금을 고분해능으로 분석해 나노 스케일에서의 자기적·전기적·기계적 특성을 탐구합니다.',
'Email':'이메일','Phone':'전화','Office':'연구실',
'L3424, KIST, 5 Hwarang-ro 14-gil, Seongbuk-gu, Seoul':'서울특별시 성북구 화랑로14길 5, KIST L3424',
'Experience':'경력','Education':'학력','Current Service':'현재 학회·저널 활동','Committee Member, Korean Institute of Metals and Materials':'대한금속·재료학회 위원','Director, Editorial Committee, Korean Society of Microscopy':'한국현미경학회 편집위원회 이사','Present':'현재','Associate Editor, Applied Microscopy':'Applied Microscopy 부편집장(Associate Editor)','Board Member, Korean Society of Microscopy':'한국현미경학회 이사','Chair, Women Special Session Committee, Korean Institute of Metals and Materials':'대한금속·재료학회 여성 특별세션 위원회 위원장',
'TEM analysis of structural, electronic, magnetic and energy materials':'구조·전자·자성·에너지 소재의 TEM 분석',
'Teaches microstructural analysis by transmission electron microscopy':'투과전자현미경을 이용한 미세구조 분석 강의',
'Senior Researcher, Center for Advanced Analysis, KIST':'KIST 특성분석센터 선임연구원',
'Nanostructure analysis of structural, electronic and magnetic materials':'구조·전자·자성 소재의 나노구조 분석',
'Postdoctoral Research Associate, Materials Science and Technology Division, Oak Ridge National Laboratory, USA':'미국 오크리지 국립연구소(ORNL) 재료과학기술부 박사후연구원',
'In-situ STM/STEM studies of ferroelectrics; atomic and electronic structure of multiferroic BiFeO₃ films':'강유전체의 in-situ STM/STEM 연구, 다강체 BiFeO₃ 박막의 원자·전자 구조 분석',
'Visiting Researcher, Ludwig-Maximilians-Universität München, Germany':'독일 뮌헨 대학교(LMU München) 방문연구원',
'Postdoctoral Researcher, Yonsei University, Republic of Korea':'연세대학교 박사후연구원',
'TEM analysis of metallic glasses and Mg–Zn–Y alloys':'비정질 합금과 Mg–Zn–Y 합금의 TEM 분석',
'Visiting Student, University of Virginia, USA':'미국 버지니아 대학교 방문학생',
'VEELS analysis of elastic properties of amorphous materials':'VEELS를 이용한 비정질 소재의 탄성 특성 분석',
'Visiting Student, National Institute for Materials Science (NIMS), Japan':'일본 국립물질재료연구소(NIMS) 방문학생',
'Atom probe and nanoscale structural analysis of quasicrystalline and amorphous alloys':'준결정·비정질 합금의 원자 탐침(atom probe) 및 나노 구조 분석',
'Ph.D., Materials Science and Engineering':'신소재공학 박사','M.S., Materials Science and Engineering':'신소재공학 석사','B.S., Materials Science and Engineering':'신소재공학 학사',
'Yonsei University, Seoul':'연세대학교',
'Current members':'현재 구성원',

'Postdoctoral Researcher':'박사후연구원','Ph.D. Candidate':'박사과정','M.S. Candidate':'석사과정',
'Operando TEM':'operando TEM','Solid oxide cells':'고체산화물 셀','Thin films':'박막','High-entropy alloys':'고엔트로피 합금',
'Details':'자세히',
'Center for Hydrogen Energy Materials, KIST':'KIST 수소에너지소재연구센터',
'Ph.D., Materials Science and Engineering, Yonsei University':'연세대학교 신소재공학 박사',
'Co-advisor: Prof. WooChul Jung, Seoul National University':'공동지도교수: 정우철 교수 (서울대학교)',
'M.S., Materials Science and Engineering, Dongguk University':'동국대학교 신소재공학 석사',
'Division of Nano Convergence, University of Science and Technology (UST)':'과학기술연합대학원대학교(UST) 나노융합 전공',
'B.S., Materials Science and Engineering, University of Engineering and Technology, Lahore, Pakistan':'파키스탄 라호르 공과대학교(UET) 신소재공학 학사',
'Alumni':'졸업생','Name':'이름','Degree':'학위','Research topic':'연구 주제','Current position':'현재 소속',
'Alumni will be listed here.':'졸업생 명단이 이곳에 올라갈 예정입니다.',

// gallery
'Images and movies from our microscopes, and moments from lab life.':'연구실 현미경으로 담은 이미지와 영상, 그리고 연구실의 일상입니다.',
'From the microscope':'현미경으로 본 세계',
'Images and movies recorded in our lab. Select one to enlarge.':'연구실에서 직접 촬영한 이미지와 영상입니다. 누르면 크게 볼 수 있습니다.',
'Lorentz TEM movie of a dense Néel-type skyrmion lattice (2× speed). NPG Asia Materials (2020)':'고밀도 Néel형 스커미온 격자의 로렌츠 TEM 영상 (2배속). NPG Asia Materials (2020)',
'LSM/YSZ interface in a solid oxide electrolysis cell with strain maps. Energy & Environmental Science (2024)':'고체산화물 수전해 셀의 LSM/YSZ 계면과 변형률 지도. Energy & Environmental Science (2024)',
'SEM and EDS maps of a degraded SOFC air electrode. Advanced Science (2026)':'열화된 SOFC 공기극의 SEM·EDS 지도. Advanced Science (2026)',
'Nanocatalysts on a GDC electrolyte: STEM, EDS and EELS. ACS Nano (2025)':'GDC 전해질 위 나노촉매의 STEM·EDS·EELS 분석. ACS Nano (2025)',
'Strain maps of L2₁ precipitates in Al-Cr-Fe-Ni-Ti alloys. Acta Materialia (2021)':'Al-Cr-Fe-Ni-Ti 합금 내 L2₁ 석출물의 변형률 지도. Acta Materialia (2021)',
'Machine-learning phase and orientation maps of Y:HfO₂. npj Computational Materials (2025)':'머신러닝으로 얻은 Y:HfO₂의 상·방위 지도. npj Computational Materials (2025)',
'Paper':'논문','Lab life':'연구실 일상',
'Two amorphous phases formed by liquid phase separation in a Y–Ti–Al–Co alloy (TEM). Applied Physics Letters 85, 6353–6355 (2004)':'Y–Ti–Al–Co 합금에서 액상 분리로 생긴 두 비정질 상 (TEM). Applied Physics Letters 85, 6353–6355 (2004)',
'Octahedral tilts suppressed at a BiFeO₃/LSMO interface, atomic-resolution STEM. Physical Review Letters 105, 087204 (2010)':'BiFeO₃/LSMO 계면에서 억제된 산소 팔면체 기울기, 원자 분해능 STEM. Physical Review Letters 105, 087204 (2010)',
'CVD graphene annealed at 400 °C: grain map by dark-field TEM. Applied Microscopy 45, 23–31 (2015)':'400 °C로 어닐링한 CVD 그래핀의 암시야 TEM 결정립 지도. Applied Microscopy 45, 23–31 (2015)',
'Icosahedral quasicrystal frozen in a bulk metallic glass, near a shear band (TEM). Materials & Design 138, 129–139 (2018)':'벌크 비정질 합금 속에 얼어붙은 정이십면체 준결정과 전단띠 (TEM). Materials & Design 138, 129–139 (2018)',
'Graphene oxide at atomic resolution. Carbon 91, 178–187 (2015)':'원자 분해능으로 본 산화 그래핀. Carbon 91, 178–187 (2015)',
'Microscale BTS portraits carved with a focused ion beam (SEM image). Applied Microscopy 49, 4 (2019)':'집속이온빔으로 새긴 마이크로 크기의 BTS 초상 (SEM 이미지). Applied Microscopy 49, 4 (2019)',
'Conferences, workshops and everyday moments in the lab.':'학회, 워크숍, 그리고 연구실의 평범한 하루.',
'Photos from conferences, workshops and lab events will appear here.':'학회, 워크숍, 연구실 행사 사진이 이곳에 올라갈 예정입니다.',
'Pause slideshow':'자동 넘김 멈추기','View all':'한눈에 보기','Slideshow':'슬라이드로 보기','Play slideshow':'자동 넘김 재생','Microscope images':'현미경 이미지','Lab life photos':'연구실 일상 사진',

// news page
'News and notices':'소식과 공지',
'Open positions, the lab in the media, and the latest papers, covers, patents, awards and new members.':'모집 공고, 언론 보도, 그리고 최신 논문·표지·특허·수상·새 구성원 소식입니다.',
'We are recruiting':'구성원 모집','Join M.A.T.E. Lab':'M.A.T.E. Lab에서 함께 연구해요',
'Watch materials at work, atom by atom. We are looking for people who want to study energy and electronic materials with in-situ and operando transmission electron microscopy.':'작동하는 소재를 원자 단위로 관찰합니다. in-situ·operando 투과전자현미경으로 에너지·전자 소재를 연구하고 싶은 분을 찾고 있습니다.',
'Graduate students':'대학원생','M.S. and Ph.D. programs through the University of Science and Technology (UST) at KIST.':'과학기술연합대학원대학교(UST) KIST 스쿨의 석사·박사 과정.',
'Postdoctoral researchers':'박사후연구원','Ph.D. in materials science, physics or chemistry; TEM experience is a plus.':'재료공학·물리학·화학 박사. TEM 경험이 있으면 우대합니다.',
'Research interns':'연구 인턴','Undergraduate and graduate students who want hands-on experience with electron microscopy.':'전자현미경을 직접 다뤄 보고 싶은 학부생과 대학원생.',
'Email Dr. Hye Jung Chang':'장혜정에게 이메일 보내기',
'Send your CV and a short note on your research interests to almacore@kist.re.kr':'이력서와 관심 연구 분야를 짧게 적어 almacore@kist.re.kr로 보내 주세요.',
'In the media':'언론 보도',
'Cracking the code of performance degradation in solid oxide cells at the atomic level':'고체산화물 셀 성능 저하의 원인을 원자 수준에서 밝히다',
'Energy & Environmental Science (2024): degradation of solid oxide electrolysis cells seen with advanced TEM.':'Energy & Environmental Science (2024): 첨단 TEM으로 본 고체산화물 수전해 셀의 열화.',
'Read the article ↗':'기사 보기 ↗','Watch the video ↗':'영상 보기 ↗','KIST YouTube':'KIST 유튜브','KBS News 9 report: chromium in fine dust traced to yellow road paint.':'KBS 9시 뉴스 보도: 미세먼지 속 크롬의 주된 출처로 노란색 도로 페인트를 지목.',
'A short KIST video on focused ion beam (FIB) work: tiny portraits carved with an ion beam.':'집속이온빔(FIB)으로 아주 작은 초상을 새기는 과정을 담은 KIST 영상.',
'The team of Dr. Hye Jung Chang used advanced TEM to reveal, at the nanometre scale, how high-temperature electrolysis cells begin to degrade.':'장혜정 연구팀이 첨단 TEM으로 고온 수전해 전지의 성능이 떨어지기 시작하는 원인을 나노 단위에서 밝혀낸 연구.',
'Lab news':'연구실 소식','All':'전체','Journal cover':'저널 표지','Patent':'특허','Software':'소프트웨어','Award':'수상','New member':'새 구성원','Conference':'학회',
'Filter news':'소식 종류 고르기'
};
const KIND={'Paper':'논문','Journal cover':'저널 표지','Patent':'특허','Software':'소프트웨어','Award':'수상','New member':'새 구성원','Conference':'학회'};
const RE=[
 [/^Scroll down in the list to see (\d+) more$/,(m,a)=>`목록을 아래로 스크롤하면 ${a}개 더 볼 수 있습니다`],
 [/^(\d+) of (\d+) publications$/,(m,a,b)=>`논문 ${b}편 중 ${a}편`],
 [/^Show more \((\d+) left\)$/,(m,a)=>`더 보기 (${a}편 남음)`],
 [/^(\d+) published items?$/,(m,a)=>`공개 특허 ${a}건`],
 [/^(\d{4}) · (.+) · (\d+) citations?$/,(m,y,j,c)=>`${y} · ${j} · 인용 ${c}회`],
 [/^(\d+) citations?$/,(m,c)=>`인용 ${c}회`],
 [/^(\d+) papers?$/,(m,c)=>`논문 ${c}편`],
 [/^Granted (KR|US) (.+)$/,(m,c,n)=>`등록 ${c} ${n}`],
 [/^Published (KR|US) application ↗$/,(m,c)=>`${c} 공개 출원 ↗`],
 [/^(Paper|Journal cover|Patent|Software|Award|New member|Conference) · (\d{4}-\d\d-\d\d)$/,(m,k,d)=>`${KIND[k]} · ${d}`],
 [/^Vol\. (\d+), Issue (\d+), (.+)$/,(m,v,i,p)=>`${v}권 ${i}호, ${p}`],
 [/^(\d{4}) – present$/,(m,y)=>`${y} – 현재`],
 [/^Enlarge: (.+)$/,(m,t)=>`크게 보기: ${KO[t]||t}`]
];
const T={'People | M.A.T.E. Lab':'구성원 | M.A.T.E. Lab','Gallery | M.A.T.E. Lab':'갤러리 | M.A.T.E. Lab','News | M.A.T.E. Lab':'소식 | M.A.T.E. Lab','Research Library | M.A.T.E. Lab':'연구 라이브러리 | M.A.T.E. Lab','M.A.T.E. Lab | Materials Analysis using TEM at KIST':'M.A.T.E. Lab | KIST 투과전자현미경 소재 분석 연구실'};

function tr(s){
 const k=s.replace(/\s+/g,' ').trim(); if(!k)return null;
 if(Object.prototype.hasOwnProperty.call(KO,k))return KO[k];
 for(const [r,f] of RE){if(r.test(k))return k.replace(r,f)}
 return null;
}
const ATTR=['placeholder','aria-label','title'];
const origText=new WeakMap(), origAttr=new WeakMap();
let lang='en';
function doNode(n){
 if(n.nodeType===3){
  const p=n.parentElement; if(!p||p.closest('script,style,[translate=no]'))return;
  const src=origText.has(n)?origText.get(n):n.nodeValue;
  if(lang==='ko'){const t=tr(src); if(t!=null){if(!origText.has(n))origText.set(n,src); const lead=src.match(/^\s*/)[0],tail=src.match(/\s*$/)[0]; const v=lead+t+tail; if(n.nodeValue!==v)n.nodeValue=v;}}
  else if(origText.has(n)){if(n.nodeValue!==src)n.nodeValue=src}
  return;
 }
 if(n.nodeType!==1||n.matches('script,style'))return;
 let o=origAttr.get(n);
 for(const a of ATTR){if(!n.hasAttribute(a))continue;
  const cur=n.getAttribute(a);
  if(lang==='ko'){const base=(o&&o[a]&&(cur===o[a].ko))?o[a].en:cur; const t=tr(base); if(t!=null){o=o||{};o[a]={en:base,ko:t};origAttr.set(n,o); if(cur!==t)n.setAttribute(a,t)}}
  else if(o&&o[a]&&cur===o[a].ko)n.setAttribute(a,o[a].en);
 }
 if(n.tagName==='INPUT'&&n.type==='button'){}
 for(const c of n.childNodes)doNode(c);
}
let busy=false;
function run(root){busy=true;doNode(root);busy=false}
const mo=new MutationObserver(ms=>{if(busy)return;busy=true;for(const m of ms){if(m.type==='characterData')doNode(m.target);else if(m.type==='attributes')doNode(m.target);else m.addedNodes.forEach(doNode)}busy=false});
let titleEn=document.title;
function apply(l){
 lang=l; document.documentElement.lang=l; document.documentElement.classList.toggle('ko',l==='ko');
 if(l==='ko'&&!document.getElementById('kofont')){const k=document.createElement('link');k.id='kofont';k.rel='stylesheet';k.href='https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap';document.head.appendChild(k)}
 if(T[titleEn])document.title=l==='ko'?T[titleEn]:titleEn;
 run(document.body);
 document.querySelectorAll('.lg').forEach(b=>{b.textContent=l==='ko'?'EN':'한국어';b.setAttribute('aria-label',l==='ko'?'Switch to English':'한국어로 보기');b.setAttribute('lang',l==='ko'?'en':'ko')});
 document.documentElement.classList.remove('ko-wait');
}
window.MATE_LANG={set(l){try{localStorage.setItem('lang',l)}catch(e){} apply(l)},get:()=>lang};
let saved='en'; try{saved=localStorage.getItem('lang')||'en'}catch(e){}
function start(){
 apply(saved);
 mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});
 document.addEventListener('click',e=>{const b=e.target.closest('.lg');if(b)window.MATE_LANG.set(lang==='ko'?'en':'ko')});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
setTimeout(()=>document.documentElement.classList.remove('ko-wait'),1500);
})();
