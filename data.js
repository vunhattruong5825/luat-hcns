const T='https://thuvienphapluat.vn/van-ban/',L='Lao-dong-Tien-luong/',B='Bao-hiem/',Y='The-thao-Y-te/',M='Tai-nguyen-Moi-truong/';
const g=id=>'https://vanban.chinhphu.vn/?docid='+id+'&pageid=27160',v=id=>'https://vbpl.vn/van-ban/chi-tiet/'+id,D='https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/';
/* key:[tên, trích yếu, hiệu lực, nhóm, áp dụng(0 cả ba,1 phòng khám,2 khi có phát sinh), link TVPL, link Chính phủ, ghi chú] */
const DOCS={
bl:['Bộ luật Lao động 45/2019/QH14','Hợp đồng, tiền lương, giờ làm, nghỉ phép, kỷ luật, nội quy','2021-01-01','ld',0,T+L+'Bo-Luat-lao-dong-2019-333670.aspx',g(198540),'Đã sửa một phần, có sửa đổi tiếp từ 01/03/2027'],
l52:['Luật 52/2026/QH16','Sửa Bộ luật Lao động, Luật Lưu trữ và một số luật khác','2027-03-01','ld',0,T+L+'Luat-sua-doi-Bo-luat-Lao-dong-Luat-Luu-tru-Luat-Binh-dang-gioi-Luat-Hoat-dong-chu-thap-do-2026-so-52-2026-QH16-736662.aspx',g(220665)],
ds:['Luật Dân số 113/2025/QH15','Kéo dài thời gian nghỉ thai sản khi sinh con thứ hai','2026-07-01','ld',0,T+'Van-hoa-Xa-hoi/Luat-dan-so-2025-so-113-2025-QH15-443680.aspx',D+'01/luat113-2025.pdf'],
n145:['Nghị định 145/2020/NĐ-CP','Hướng dẫn Bộ luật Lao động về điều kiện lao động và quan hệ lao động','2021-02-01','ld',0,T+L+'Nghi-dinh-145-2020-ND-CP-huong-dan-Bo-luat-Lao-dong-ve-dieu-kien-lao-dong-quan-he-lao-dong-459400.aspx',g(201967),'Đã hết hiệu lực một phần'],
n318:['Nghị định 318/2025/NĐ-CP','Đăng ký lao động và hệ thống thông tin thị trường lao động','2026-01-01','ld',0,T+L+'Nghi-dinh-318-2025-ND-CP-huong-dan-Luat-Viec-lam-ve-dang-ky-lao-dong-684385.aspx',g(216184)],
t10:['Thông tư 10/2020/TT-BLĐTBXH','Nội dung của hợp đồng lao động, nghề ảnh hưởng xấu đến sinh sản và nuôi con','2021-01-01','ld',0,T+L+'Thong-tu-10-2020-TT-BLDTBXH-huong-dan-Bo-luat-Lao-dong-noi-dung-hop-dong-lao-dong-454406.aspx','','Có sửa đổi từ 01/03/2027'],
t37:['Thông tư 37/2026/TT-BNV','Sửa Thông tư 10/2020 về nội dung hợp đồng lao động','2027-03-01','ld',0,'',g(220948)],
n135:['Nghị định 135/2020/NĐ-CP','Tuổi nghỉ hưu','2021-01-01','ld',0,T+L+'Nghi-dinh-135-2020-ND-CP-tuoi-nghi-huu-445512.aspx',g(201650)],
n337:['Nghị định 337/2025/NĐ-CP','Hợp đồng lao động điện tử','2026-01-01','ld',2,T+L+'Nghi-dinh-337-2025-ND-CP-giao-ket-thuc-hien-hop-dong-lao-dong-dien-tu-679694.aspx',g(216284)],
t08:['Thông tư 08/2026/TT-BNV','Hướng dẫn Nghị định 337/2025 về hợp đồng lao động điện tử','2026-07-01','ld',2,T+L+'Thong-tu-08-2026-TT-BNV-huong-dan-Nghi-dinh-337-2025-ND-CP-hop-dong-lao-dong-dien-tu-705977.aspx',g(218200)],
n393:['Nghị định 393/2026/NĐ-CP','Người lao động nước ngoài làm việc tại Việt Nam','2026-12-05','ld',2,T+L+'Nghi-dinh-393-2026-ND-CP-quy-dinh-ve-nguoi-lao-dong-nuoc-ngoai-lam-viec-tai-Viet-Nam-729893.aspx',g(220059)],
n283:['Nghị định 283/2026/NĐ-CP','Xử phạt vi phạm về lao động, bảo hiểm xã hội','2026-09-10','ld',0,T+B+'Nghi-dinh-283-2026-ND-CP-xu-phat-vi-pham-hanh-chinh-linh-vuc-lao-dong-bao-hiem-xa-hoi-642116.aspx',g(218871)],
n451:['Nghị định 451/2026/NĐ-CP','Giải quyết khiếu nại về lao động, an toàn, vệ sinh lao động','2026-12-22','ld',0,T+L+'Nghi-dinh-451-2026-ND-CP-giai-quyet-khieu-nai-trong-linh-vuc-lao-dong-an-toan-ve-sinh-lao-dong-740741.aspx',g(220795),'Thay Nghị định 24/2018'],
cd:['Luật Công đoàn 50/2024/QH15','Tổ chức công đoàn và tài chính công đoàn','2025-07-01','ld',0,T+'Doanh-nghiep/Luat-Cong-doan-2024-445264.aspx',g(212478),'Đã sửa một phần'],
n105cd:['Nghị định 105/2026/NĐ-CP','Tài chính công đoàn, thời hạn đóng kinh phí','2026-05-16','ld',0,T+L+'Nghi-dinh-105-2026-ND-CP-huong-dan-Luat-Cong-doan-ve-tai-chinh-cong-doan-700039.aspx',g(217500)],
n399:['Nghị định 399/2026/NĐ-CP','Lương tối thiểu theo tháng và theo giờ','2027-01-01','lu',0,T+L+'Nghi-dinh-399-2026-ND-CP-muc-luong-toi-thieu-doi-voi-nguoi-lao-dong-lam-viec-theo-hop-dong-lao-dong-731671.aspx',g(220166),'Thay Nghị định 293/2025'],
bh:['Luật Bảo hiểm xã hội 41/2024/QH15','Đối tượng, mức đóng và các chế độ BHXH','2025-07-01','bh',0,T+B+'Luat-Bao-hiem-xa-hoi-2024-557190.aspx',g(211199),'Có sửa đổi từ 01/03/2027'],
l53:['Luật 53/2026/QH16','Sửa Luật Bảo hiểm xã hội','2027-03-01','bh',0,'https://thuvienphapluat.vn/phap-luat-doanh-nghiep/bai-viet/luat-sua-doi-luat-bao-hiem-xa-hoi-2026-va-diem-moi-tu-0132027-51491.html',g(220666)],
n158:['Nghị định 158/2025/NĐ-CP','Chi tiết về BHXH bắt buộc','2025-07-01','bh',0,T+B+'Nghi-dinh-158-2025-ND-CP-huong-dan-Luat-Bao-hiem-xa-hoi-ve-bao-hiem-xa-hoi-bat-buoc-634792.aspx',g(214189),'Khoản 2 Điều 43 bị bãi bỏ từ 01/02/2027'],
t12:['Thông tư 12/2025/TT-BNV','Hướng dẫn BHXH bắt buộc','2025-07-01','bh',0,T+B+'Thong-tu-12-2025-TT-BNV-huong-dan-Luat-Bao-hiem-xa-hoi-ve-bao-hiem-xa-hoi-bat-buoc-634791.aspx',v(179089)],
n274:['Nghị định 274/2025/NĐ-CP','Xử lý chậm đóng, trốn đóng BHXH và bảo hiểm thất nghiệp','2025-11-30','bh',0,T+B+'Nghi-dinh-274-2025-ND-CP-huong-dan-Luat-Bao-hiem-xa-hoi-cham-tron-dong-bao-hiem-xa-hoi-653507.aspx',g(215646)],
vl:['Luật Việc làm 74/2025/QH15','Đăng ký lao động, bảo hiểm thất nghiệp','2026-01-01','bh',0,T+L+'Luat-Viec-lam-2025-so-74-2025-QH15-530912.aspx',g(214560)],
n374:['Nghị định 374/2025/NĐ-CP','Thủ tục và báo cáo bảo hiểm thất nghiệp','2026-01-01','bh',0,T+B+'Nghi-dinh-374-2025-ND-CP-huong-dan-Luat-Viec-lam-ve-bao-hiem-that-nghiep-688344.aspx',g(216493)],
n188:['Nghị định 188/2025/NĐ-CP','Hướng dẫn Luật Bảo hiểm y tế','2025-08-15','bh',0,T+B+'Nghi-dinh-188-2025-ND-CP-huong-dan-Luat-Bao-hiem-y-te-641049.aspx',g(214515),'Đang có dự thảo sửa đổi'],
n424:['Nghị định 424/2026/NĐ-CP','Mức đóng quỹ tai nạn lao động, bệnh nghề nghiệp','2027-02-01','bh',0,'https://thuvienphapluat.vn/banan/tin-tuc/nghi-dinh-4242026nd-cp-quy-dinh-muc-dong-quy-bao-hiem-tai-nan-lao-dong-benh-nghe-nghiep-chi-tiet-ra-54921.html',g(220428)],
tn:['Luật Thuế thu nhập cá nhân 109/2025/QH15','Biểu thuế, giảm trừ gia cảnh, thu nhập miễn thuế','2026-07-01','tx',0,T+'Thue-Phi-Le-Phi/Luat-Thue-thu-nhap-ca-nhan-2025-so-109-2025-QH15-665870.aspx',g(216495),'Đã sửa một phần'],
n253:['Nghị định 253/2026/NĐ-CP','Hướng dẫn Luật Thuế thu nhập cá nhân','2026-07-01','tx',0,T+'Thue-Phi-Le-Phi/Nghi-dinh-253-2026-ND-CP-huong-dan-Luat-Thue-thu-nhap-ca-nhan-699193.aspx',g(218684)],
t87:['Thông tư 87/2026/TT-BTC','Hướng dẫn Luật Thuế thu nhập cá nhân và Nghị định 253/2026','2026-07-01','tx',0,T+'Thue-Phi-Le-Phi/Thong-tu-87-2026-TT-BTC-huong-dan-Luat-Thue-thu-nhap-ca-nhan-Nghi-dinh-253-2026-ND-CP-713265.aspx',g(218772)],
at:['Luật An toàn, vệ sinh lao động 84/2015/QH13','Huấn luyện, khám sức khỏe, bảo hộ, tai nạn lao động','2016-07-01','at',0,T+L+'Luat-an-toan-ve-sinh-lao-dong-2015-281961.aspx',g(180606),'Đã sửa một phần, có sửa đổi tiếp từ 01/03/2027'],
l57:['Luật 57/2026/QH16','Sửa Luật An toàn, vệ sinh lao động','2027-03-01','at',0,T+L+'Luat-An-toan-ve-sinh-lao-dong-sua-doi-2026-so-57-2026-QH16-736653.aspx',D+'12/204-vbhn-vpqh.signed.pdf','Liên kết Chính phủ mở bản hợp nhất'],
n39:['Nghị định 39/2016/NĐ-CP','Khai báo, điều tra, báo cáo tai nạn lao động; bộ phận an toàn','2016-07-01','at',0,T+L+'Nghi-dinh-39-2016-ND-CP-huong-dan-Luat-an-toan-ve-sinh-lao-dong-299834.aspx',v(105821)],
n44:['Nghị định 44/2016/NĐ-CP','Huấn luyện an toàn, kiểm định thiết bị, quan trắc môi trường lao động','2016-07-01','at',0,T+L+'Nghi-dinh-44-2016-ND-CP-ky-thuat-an-toan-lao-dong-huan-luyen-an-toan-ve-sinh-moi-truong-lao-dong-299837.aspx',v(117760),'Đã hết hiệu lực một phần'],
t07:['Thông tư 07/2016/TT-BLĐTBXH','Đánh giá nguy cơ, tự kiểm tra, báo cáo an toàn hằng năm','2016-07-01','at',0,T+L+'Thong-tu-07-2016-TT-BLDTBXH-to-chuc-thuc-hien-cong-tac-an-toan-ve-sinh-lao-dong-co-so-san-xuat-316910.aspx',v(117746)],
t27:['Thông tư 27/2026/TT-BNV','Danh mục công việc có yêu cầu nghiêm ngặt về an toàn','2027-01-01','at',1,T+L+'Thong-tu-27-2026-TT-BNV-Danh-muc-cong-viec-co-yeu-cau-nghiem-ngat-an-toan-ve-sinh-lao-dong-729820.aspx',g(220049),'Thay Thông tư 06/2020'],
t36:['Thông tư 36/2026/TT-BNV','Quy trình kiểm định nồi hơi, bình chịu áp lực và chai chứa khí','2027-02-15','at',2,'',g(220947),'Bãi bỏ Thông tư 17/2021'],
t58:['Thông tư 58/2026/TT-BYT','Vệ sinh lao động, hồ sơ sức khỏe, sơ cứu','2027-01-15','at',0,T+L+'Thong-tu-58-2026-TT-BYT-quan-ly-ve-sinh-lao-dong-va-suc-khoe-nguoi-lao-dong-736099.aspx',g(220470),'Thay Thông tư 19/2016'],
t11:['Thông tư 11/2020/TT-BLĐTBXH','Danh mục nghề nặng nhọc, độc hại, nguy hiểm','2021-03-01','at',1,T+L+'Circular-11-2020-TT-BLDTBXH-list-of-arduous-hazardous-and-dangerous-occupations-471610.aspx?tab=1',v(146697),'Đang có dự thảo thay thế'],
t28:['Thông tư 28/2021/TT-BLĐTBXH','Bồi thường, trợ cấp tai nạn lao động, bệnh nghề nghiệp','2022-03-01','at',0,T+L+'Thong-tu-28-2021-TT-BLDTBXH-huong-dan-Luat-An-toan-ve-sinh-lao-dong-502014.aspx',g(205413),'Được sửa bởi Thông tư 25/2025'],
t25:['Thông tư 25/2025/TT-BNV','Sửa Thông tư 28/2021 về tai nạn lao động, bệnh nghề nghiệp','2026-01-01','at',0,'',g(216423)],
t56:['Thông tư 56/2025/TT-BYT','Khám trước khi bố trí việc, khám phát hiện bệnh nghề nghiệp','2026-02-15','at',1,T+L+'Thong-tu-56-2025-TT-BYT-huong-dan-quan-ly-benh-nghe-nghiep-687660.aspx','','Thay Thông tư 28/2016'],
t60:['Thông tư 60/2025/TT-BYT','Bệnh nghề nghiệp được hưởng BHXH','2026-02-15','at',1,T+L+'Thong-tu-60-2025-TT-BYT-benh-nghe-nghiep-duoc-huong-bao-hiem-xa-hoi-687838.aspx','','Thay Thông tư 15/2016'],
pc:['Luật Phòng cháy, chữa cháy và cứu nạn, cứu hộ 55/2024/QH15','Trách nhiệm người đứng đầu cơ sở, phương tiện, phương án','2025-07-01','pc',0,T+'Xay-dung-Do-thi/Luat-Phong-chay-chua-chay-cuu-nan-cuu-ho-2024-so-55-2024-QH15-621347.aspx',g(212483)],
n105:['Nghị định 105/2025/NĐ-CP','Phân loại cơ sở, hồ sơ và kiểm tra phòng cháy','2025-07-01','pc',0,T+M+'Nghi-dinh-105-2025-ND-CP-huong-dan-Luat-Phong-chay-chua-chay-va-cuu-nan-cuu-ho-657317.aspx',g(213702),'Được sửa bởi Nghị định 347/2026'],
n347:['Nghị định 347/2026/NĐ-CP','Sửa Nghị định 105/2025 và ba nghị định khác','2026-09-15','pc',0,'',g(219411)],
nt:['Luật Năng lượng nguyên tử 94/2025/QH15','Khung pháp lý về giấy phép và an toàn bức xạ','2026-01-01','bx',1,T+M+'Luat-Nang-luong-nguyen-tu-2025-so-94-2025-QH15-643689.aspx',g(214602)],
n332:['Nghị định 332/2025/NĐ-CP','Bảo đảm an toàn bức xạ, cấp phép','2026-01-01','bx',1,T+M+'Nghi-dinh-332-2025-ND-CP-huong-dan-Luat-Nang-luong-nguyen-tu-bao-dam-an-toan-buc-xa-686374.aspx',v(186217),'Có sửa đổi từ 01/03/2027'],
n450:['Nghị định 450/2026/NĐ-CP','Sửa Nghị định 332/2025, đổi thẩm quyền cấp phép X-quang y tế','2027-03-01','bx',1,'',g(220798),'Cổng Chính phủ ghi 01/03/2026, văn bản ghi 01/03/2027'],
t59:['Thông tư 59/2025/TT-BKHCN','An toàn bức xạ và ứng phó sự cố','2026-01-01','bx',1,T+'Linh-vuc-khac/Thong-tu-59-2025-TT-BKHCN-quy-dinh-bao-dam-an-toan-buc-xa-va-ung-pho-su-co-buc-xa-va-hat-nhan-690036.aspx',v(187315)],
t74:['Thông tư 74/2026/TT-BKHCN','Giờ làm việc, nghỉ ngơi của nhân viên bức xạ','2027-02-01','bx',1,T+L+'Thong-tu-74-2026-TT-BKHCN-thoi-gio-lam-viec-thoi-gio-nghi-ngoi-cua-nhan-vien-buc-xa-736698.aspx',D+'12/74-bkhcn.signed.pdf'],
t75:['Thông tư 75/2026/TT-BKHCN','Đào tạo an toàn bức xạ','2027-02-01','bx',1,T+L+'Thong-tu-75-2026-TT-BKHCN-dao-tao-an-toan-buc-xa-doi-voi-nhan-vien-buc-xa-nguoi-phu-trach-an-toan-buc-xa-740354.aspx',g(220760),'Thay Thông tư 34/2014'],
kb:['Luật Khám bệnh, chữa bệnh 15/2023/QH15','Giấy phép hoạt động, giấy phép hành nghề, hồ sơ bệnh án','2024-01-01','kb',1,T+Y+'Luat-15-2023-QH15-kham-benh-chua-benh-372143.aspx',g(207396),'Đã sửa một phần, có sửa đổi tiếp từ 01/03/2027'],
l54:['Luật 54/2026/QH16','Sửa Luật Khám bệnh, chữa bệnh và một số luật khác','2027-03-01','kb',1,'https://thuvienphapluat.vn/hoi-dap-phap-luat/luat-so-542026qh16-luat-tre-em-luat-nguoi-khuyet-tat-luat-kham-benh-chua-benh-luat-duoc-luat-nguoi-138112531.html',g(220667)],
n96:['Nghị định 96/2023/NĐ-CP','Giấy phép hành nghề, đăng ký hành nghề, điều kiện phòng khám','2024-01-01','kb',1,T+Y+'Nghi-dinh-96-2023-ND-CP-huong-dan-Luat-Kham-benh-chua-benh-583328.aspx',v(168128),'Đã hết hiệu lực một phần'],
t32:['Thông tư 32/2023/TT-BYT','Hành nghề, cập nhật kiến thức y khoa, khám sức khỏe','2024-01-01','kb',1,T+Y+'Thong-tu-32-2023-TT-BYT-huong-dan-Luat-Kham-benh-chua-benh-593360.aspx',v(167907),'Được sửa bởi Thông tư 25/2026'],
t25y:['Thông tư 25/2026/TT-BYT','Sửa Thông tư 32/2023','2026-08-15','kb',1,'',g(218704)],
t16:['Thông tư 16/2018/TT-BYT','Kiểm soát nhiễm khuẩn','2018-10-01','kb',1,T+Y+'Thong-tu-16-2018-TT-BYT-quy-dinh-ve-kiem-soat-nhiem-khuan-trong-co-so-kham-benh-chua-benh-389675.aspx',v(132194)],
q4079:['Quyết định 4079/QĐ-BYT','Hướng dẫn khử khuẩn, tiệt khuẩn dụng cụ và thiết bị y tế','2026-12-28','kb',1,T+Y+'Quyet-dinh-4079-QD-BYT-2026-huong-dan-khu-khuan-tiet-khuan-dung-cu-thiet-bi-y-te-741558.aspx','','Thay Quyết định 3671/QĐ-BYT năm 2012'],
t20:['Thông tư 20/2021/TT-BYT','Phân loại, thu gom, lưu giữ chất thải y tế','2022-01-10','kb',1,T+M+'Thong-tu-20-2021-TT-BYT-quan-ly-chat-thai-y-te-trong-pham-vi-khuon-vien-co-so-y-te-496061.aspx',v(166211)],
t46:['Thông tư 46/2026/TT-BYT','Tiêu chuẩn chất lượng cơ bản của cơ sở khám, chữa bệnh không phải bệnh viện','2027-01-01','kb',1,T+Y+'Thong-tu-46-2026-TT-BYT-tieu-chuan-chat-luong-co-ban-doi-voi-co-so-kham-benh-chua-benh-734223.aspx',g(220297)],
pb:['Luật Phòng bệnh 114/2025/QH15','Phòng, chống dịch bệnh','2026-07-01','kb',1,T+Y+'Luat-Phong-benh-2025-so-114-2025-QH15-658530.aspx',g(216498)],
n90:['Nghị định 90/2026/NĐ-CP','Xử phạt vi phạm trong lĩnh vực y tế','2026-05-15','kb',1,T+'Vi-pham-hanh-chinh/Nghi-dinh-90-2026-ND-CP-xu-phat-vi-pham-hanh-chinh-trong-linh-vuc-y-te-639959.aspx',g(217386),'Thay Nghị định 117/2020'],
dl:['Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15','Dữ liệu nhân viên, ứng viên và bệnh nhân','2026-01-01','dl',0,T+'Bo-may-hanh-chinh/Luat-Bao-ve-du-lieu-ca-nhan-2025-so-91-2025-QH15-625628.aspx',g(214590)],
n356:['Nghị định 356/2025/NĐ-CP','Nhân sự bảo vệ dữ liệu, hồ sơ đánh giá tác động','2026-01-01','dl',0,T+'Quyen-dan-su/Nghi-dinh-356-2025-ND-CP-huong-dan-Luat-Bao-ve-du-lieu-ca-nhan-687428.aspx',g(216387)],
lt:['Luật Lưu trữ 33/2024/QH15','Quản lý, lưu trữ hồ sơ, tài liệu','2025-07-01','dl',2,T+'bo-may-hanh-chinh/Luat-Luu-tru-2024-545181.aspx',g(211191),'Có sửa đổi từ 01/03/2027']
};
const TOP={hs:'Hợp đồng và hồ sơ lao động',hd:'Hợp đồng và thử việc',cn:'Chấm dứt hợp đồng',lu:'Tiền lương',tg:'Giờ làm và nghỉ phép',kl:'Kỷ luật lao động',kn:'Khiếu nại về lao động',nu:'Bảo vệ lao động nữ',ts:'Thai sản',bh:'Bảo hiểm và công đoàn',tx:'Thuế thu nhập cá nhân',at:'An toàn, sức khỏe lao động',pc:'Phòng cháy, chữa cháy',bx:'An toàn bức xạ',kb:'Khám bệnh, chữa bệnh',dl:'Dữ liệu cá nhân',ph:'Mức phạt'};
/* mảng công việc: [tên, mô tả, chủ đề] */
const AR={
cb:['C&amp;B','Lương, thưởng, giờ làm, nghỉ phép và thuế thu nhập cá nhân',['lu','tg','tx']],
bx:['BHXH','Bảo hiểm xã hội, y tế, thất nghiệp, thai sản và kinh phí công đoàn',['bh','ts']],
hc:['Hành chính','Hợp đồng, hồ sơ, nội quy, văn bản lao động và dữ liệu cá nhân',['hs','dl']],
qh:['Quan hệ lao động','Thử việc, thay đổi công việc, nghỉ việc và kỷ luật',['hd','cn','kl','kn','nu']],
se:['HSE','An toàn lao động, sức khỏe, phòng cháy và bức xạ',['at','pc','bx']],
pk:['Pháp lý phòng khám','Giấy phép, hành nghề, kiểm soát nhiễm khuẩn và chất thải y tế',['kb']],
ph:['Mức phạt','Xử phạt vi phạm hành chính',['ph']]};
const TA={};Object.entries(AR).forEach(([k,a])=>a[2].forEach(t=>TA[t]=k));
/* mảng chính của từng văn bản */
const DA={ld:'qh',lu:'cb',bh:'bx',tx:'cb',at:'se',pc:'se',bx:'se',kb:'pk',dl:'hc'},DX={ds:'bx',n318:'hc',t10:'hc',t37:'hc',n337:'hc',t08:'hc',cd:'bx',n105cd:'bx',n283:'ph'};
const da=k=>DX[k]||DA[DOCS[k][3]],IA={l52:'cb',n145:'hc'},ia=k=>IA[k]||da(k);
/* [chủ đề, tiêu đề, nội dung, áp dụng, [[văn bản, 'Điều..', số điều]], hiệu lực riêng, nguồn thứ cấp] */
const P=[
['hs','Hình thức hợp đồng lao động','Ký bằng văn bản, mỗi bên giữ một bản. Hợp đồng điện tử có giá trị như văn bản. Chỉ được giao kết bằng lời nói khi thời hạn dưới 1 tháng, trừ một số trường hợp luật quy định.',0,[['bl','Điều 14',14]]],
['hs','Nội dung bắt buộc của hợp đồng','Ghi rõ thông tin hai bên, công việc và địa điểm, thời hạn, mức lương, phụ cấp và khoản bổ sung, nâng lương, giờ làm và nghỉ, bảo hộ, bảo hiểm, đào tạo.',0,[['bl','Điều 21',21],['t10','Điều 3',3]]],
['hs','Thông tin hai bên trong hợp đồng','Từ 01/03/2027, hợp đồng ghi họ tên, ngày sinh, giới tính, nơi cư trú, số định danh cá nhân hoặc hộ chiếu của người lao động. Tên và địa chỉ công ty ghi theo giấy đăng ký doanh nghiệp. Hợp đồng đã ký trước đó được dùng đến hết hạn, nhưng khi sửa đổi, bổ sung thì phải cập nhật các thông tin này.',0,[['t37','Điều 1',1],['t37','Điều 2',2]],'2027-03-01'],
['hd','Loại và thời hạn hợp đồng','Hợp đồng xác định thời hạn tối đa 36 tháng và chỉ được ký thêm một lần, trừ một số trường hợp luật quy định. Hết hạn mà người lao động vẫn làm việc thì phải ký mới trong 30 ngày, nếu không sẽ thành hợp đồng không xác định thời hạn.',0,[['bl','Điều 20',20]]],
['hd','Thời gian thử việc','Tối đa 180 ngày với người quản lý doanh nghiệp, 60 ngày với việc cần trình độ cao đẳng trở lên, 30 ngày với việc cần trình độ trung cấp hoặc nhân viên nghiệp vụ, 6 ngày làm việc với việc khác. Không thử việc với hợp đồng dưới 1 tháng.',0,[['bl','Điều 24',24],['bl','Điều 25',25]]],
['hd','Lương thử việc và kết thúc thử việc','Lương thử việc ít nhất bằng 85% lương của công việc đó. Hết thử việc, công ty phải thông báo kết quả. Trong thời gian thử việc, mỗi bên có thể hủy mà không cần báo trước.',0,[['bl','Điều 26',26],['bl','Điều 27',27]]],
['hd','Chuyển người lao động làm việc khác','Không quá 60 ngày làm việc cộng dồn trong 1 năm, trừ khi người lao động đồng ý bằng văn bản. Báo trước ít nhất 3 ngày làm việc. Lương công việc mới thấp hơn thì giữ lương cũ 30 ngày làm việc, sau đó ít nhất bằng 85% lương cũ và không dưới lương tối thiểu.',0,[['bl','Điều 29',29]]],
['hs','Sổ quản lý lao động','Lập sổ bằng giấy hoặc điện tử trong 30 ngày kể từ ngày bắt đầu hoạt động, và xuất trình khi cơ quan có thẩm quyền yêu cầu.',0,[['bl','Điều 12',12],['n145','Điều 3',3]]],
['hs','Đăng ký thông tin lao động','Đăng ký và điều chỉnh thông tin lao động được làm cùng hồ sơ BHXH, áp dụng từ 01/07/2026.',0,[['n318','Điều 5',5],['n318','Điều 7',7]]],
['hs','Hợp đồng lao động điện tử','Công ty ký hợp đồng điện tử phải dùng nền tảng đáp ứng điều kiện của nghị định. Từ 01/01/2027 cần đáp ứng đủ Điều 6.',2,[['n337','Điều 6',6],['t08','Toàn văn',0]],0,1],
['hd','Người lao động nước ngoài','Khi tuyển người nước ngoài, phải kiểm tra điều kiện và thủ tục giấy phép lao động theo nghị định mới, áp dụng từ 05/12/2026.',2,[['n393','Toàn văn',0]]],
['hs','Đối thoại, hội nghị người lao động và quy chế dân chủ','Đối thoại định kỳ ít nhất 1 năm một lần, khi một bên yêu cầu và khi có vụ việc. Gửi nội dung trước ít nhất 5 ngày làm việc và công bố nội dung chính trong 3 ngày làm việc sau khi kết thúc. Tổ chức hội nghị người lao động hằng năm và ban hành quy chế dân chủ.',0,[['bl','Điều 63',63],['n145','Điều 39',39],['n145','Điều 47',47],['n145','Điều 48',48]]],

['cn','Thời hạn báo trước khi đơn phương chấm dứt','Ít nhất 45 ngày với hợp đồng không xác định thời hạn, 30 ngày với hợp đồng từ 12 đến 36 tháng, 3 ngày làm việc với hợp đồng dưới 12 tháng. Công ty chỉ được đơn phương chấm dứt khi có căn cứ luật định.',0,[['bl','Điều 35',35],['bl','Điều 36',36]]],
['cn','Báo trước đối với người quản lý doanh nghiệp','Ít nhất 120 ngày với hợp đồng không xác định thời hạn hoặc từ 12 tháng trở lên, và ít nhất một phần tư thời hạn với hợp đồng dưới 12 tháng.',0,[['n145','Điều 7',7]]],
['cn','Tự ý bỏ việc','Người lao động tự ý bỏ việc không có lý do chính đáng từ 5 ngày làm việc liên tục thì công ty được đơn phương chấm dứt hợp đồng và không phải báo trước.',0,[['bl','Điều 36',36]]],
['cn','Trường hợp công ty không được đơn phương chấm dứt','Người đang ốm đau, tai nạn đang điều trị theo chỉ định, đang nghỉ phép hoặc nghỉ được công ty đồng ý, đang mang thai, nghỉ thai sản hoặc nuôi con dưới 12 tháng tuổi.',0,[['bl','Điều 37',37]]],
['cn','Trợ cấp thôi việc','Mỗi năm làm việc được nửa tháng lương, áp dụng cho người làm từ đủ 12 tháng. Trừ thời gian đã đóng bảo hiểm thất nghiệp và thời gian đã được trả trợ cấp.',0,[['bl','Điều 46',46],['n145','Điều 8',8]]],
['cn','Trợ cấp mất việc làm','Mỗi năm làm việc được 1 tháng lương, thấp nhất bằng 2 tháng lương. Trừ thời gian đã đóng bảo hiểm thất nghiệp và thời gian đã được trả trợ cấp.',0,[['bl','Điều 47',47],['n145','Điều 8',8]]],
['cn','Thanh toán và trả giấy tờ khi nghỉ việc','Thanh toán đủ trong 14 ngày làm việc, trường hợp đặc biệt không quá 30 ngày. Công ty xác nhận thời gian đóng bảo hiểm và trả lại bản chính giấy tờ đang giữ.',0,[['bl','Điều 48',48]]],
['cn','Tuổi nghỉ hưu','Năm 2026 là 61 tuổi 6 tháng với nam và 57 tuổi với nữ. Năm 2027 là 61 tuổi 9 tháng với nam và 57 tuổi 4 tháng với nữ, trong điều kiện lao động bình thường.',0,[['bl','Điều 169',169],['n135','Điều 4',4]]],

['lu','Lương tối thiểu Vùng I','Từ 01/01/2027 là 5.700.000 đồng/tháng và 27.400 đồng/giờ. Đến hết 31/12/2026 là 5.310.000 đồng/tháng và 25.500 đồng/giờ. Tra địa bàn thuộc vùng nào trong phụ lục của nghị định.',0,[['n399','Điều 3 và Phụ lục',3],['bl','Điều 90',90]],'2027-01-01'],
['lu','Thang lương, bảng lương và định mức','Công ty tự xây dựng, tham khảo ý kiến tổ chức đại diện người lao động nếu có, và công bố công khai tại nơi làm việc trước khi áp dụng.',0,[['bl','Điều 93',93]]],
['lu','Bảng kê lương và phí chuyển lương','Mỗi lần trả lương phải có bảng kê ghi tiền lương, tiền làm thêm, làm đêm và các khoản khấu trừ. Trả qua ngân hàng thì công ty chịu phí mở tài khoản và phí chuyển lương.',0,[['bl','Điều 95',95],['bl','Điều 96',96]]],
['lu','Kỳ trả lương và trả chậm','Người hưởng lương tháng được trả mỗi tháng một lần hoặc nửa tháng một lần. Chỉ được chậm tối đa 30 ngày khi bất khả kháng. Chậm từ 15 ngày trở lên phải trả thêm tiền lãi.',0,[['bl','Điều 94',94],['bl','Điều 97',97]]],
['lu','Tiền làm thêm giờ và làm đêm','Làm thêm ngày thường ít nhất 150%, ngày nghỉ tuần 200%, ngày lễ tết 300% chưa kể lương ngày lễ. Làm đêm được thêm ít nhất 30%. Làm thêm vào ban đêm được cộng thêm 20%.',0,[['bl','Điều 98',98],['n145','Điều 55',55],['n145','Điều 57',57]]],
['lu','Lương ngừng việc','Lỗi của công ty thì trả đủ lương. Do sự cố điện, nước, thiên tai hoặc dịch bệnh thì hai bên thỏa thuận, trong đó 14 ngày làm việc đầu không thấp hơn lương tối thiểu.',0,[['bl','Điều 99',99]]],
['lu','Quy chế thưởng','Công ty quyết định và công bố công khai tại nơi làm việc sau khi tham khảo ý kiến tổ chức đại diện người lao động nếu có.',0,[['bl','Điều 104',104]]],

['tg','Giờ làm việc bình thường','Không quá 8 giờ một ngày và 48 giờ một tuần. Nếu tính theo tuần thì không quá 10 giờ một ngày. Giờ làm đêm tính từ 22 giờ đến 6 giờ sáng hôm sau.',0,[['bl','Điều 105',105],['bl','Điều 106',106]]],
['tg','Giới hạn làm thêm giờ','Phải được người lao động đồng ý. Không quá 50% giờ làm bình thường trong ngày, 40 giờ một tháng và 200 giờ một năm. Tổng giờ làm và làm thêm không quá 12 giờ một ngày.',0,[['bl','Điều 107',107],['n145','Điều 60',60]]],
['tg','Làm thêm đến 300 giờ một năm','Dịch vụ khám bệnh, chữa bệnh được làm thêm trên 200 đến 300 giờ một năm. Phải thông báo cho Sở Nội vụ chậm nhất 15 ngày kể từ ngày bắt đầu làm thêm trên 200 giờ.',1,[['n145','Điều 61',61],['n145','Điều 62',62]]],
['tg','Nghỉ giữa giờ, chuyển ca và nghỉ tuần','Làm từ 6 giờ trong ngày được nghỉ giữa giờ ít nhất 30 phút, ban đêm 45 phút. Nghỉ ít nhất 12 giờ khi chuyển ca. Nghỉ tuần ít nhất 24 giờ liên tục.',0,[['bl','Điều 109',109],['bl','Điều 110',110],['bl','Điều 111',111]]],
['tg','Nghỉ lễ, tết hưởng nguyên lương','Hiện nay là 11 ngày một năm. Từ 01/03/2027 là 13 ngày, thêm ngày 27/7 và ngày 24/11.',0,[['bl','Điều 112',112],['l52','Điều 1 khoản 8',1]]],
['tg','Nghỉ phép năm','Đủ 12 tháng làm việc được 12 ngày, 14 ngày với việc nặng nhọc, độc hại, 16 ngày với việc đặc biệt nặng nhọc, độc hại. Cứ đủ 5 năm được thêm 1 ngày. Khi thôi việc hoặc mất việc mà chưa nghỉ hết thì được trả lương cho ngày chưa nghỉ.',0,[['bl','Điều 113',113],['bl','Điều 114',114],['n145','Điều 66',66]]],
['tg','Nghỉ việc riêng','Hưởng nguyên lương 3 ngày khi kết hôn, 1 ngày khi con kết hôn, 3 ngày khi cha mẹ, vợ chồng hoặc con mất. Nghỉ 1 ngày không lương khi ông bà, anh chị em ruột mất hoặc cha mẹ, anh chị em ruột kết hôn.',0,[['bl','Điều 115',115]]],

['hs','Nội quy lao động','Công ty có từ 10 người lao động phải có nội quy bằng văn bản và nộp hồ sơ đăng ký trong 10 ngày kể từ ngày ban hành.',0,[['bl','Điều 118',118],['bl','Điều 119',119]]],
['kl','Hình thức và nguyên tắc kỷ luật','Có bốn hình thức: khiển trách, kéo dài thời hạn nâng lương không quá 6 tháng, cách chức, sa thải. Mỗi hành vi chỉ áp dụng một hình thức. Cấm phạt tiền hoặc cắt lương thay cho kỷ luật.',0,[['bl','Điều 122',122],['bl','Điều 124',124],['bl','Điều 127',127]]],
['kl','Thời hiệu và họp xử lý kỷ luật','Thời hiệu là 6 tháng, hoặc 12 tháng với vi phạm liên quan tài chính, tài sản, bí mật công nghệ và kinh doanh. Thông báo họp cho các bên trước ít nhất 5 ngày làm việc.',0,[['bl','Điều 123',123],['n145','Điều 70',70]]],
['kl','Sa thải','Chỉ áp dụng cho các hành vi luật liệt kê, ví dụ trộm cắp, đánh bạc, cố ý gây thương tích, sử dụng ma túy tại nơi làm việc, quấy rối tình dục tại nơi làm việc được quy định trong nội quy, hoặc tự ý bỏ việc 5 ngày cộng dồn trong 30 ngày hay 20 ngày trong 365 ngày.',0,[['bl','Điều 125',125]]],
['kl','Tạm đình chỉ công việc','Không quá 15 ngày, trường hợp đặc biệt không quá 90 ngày. Người lao động được tạm ứng 50% tiền lương trước khi bị đình chỉ.',0,[['bl','Điều 128',128]]],

['kn','Quyền khiếu nại và thời hiệu','Người lao động có 90 ngày để khiếu nại lần đầu, tính từ ngày nhận hoặc biết quyết định, hành vi của công ty. Nếu không đồng ý với kết quả hoặc quá hạn chưa được giải quyết, có 30 ngày để khiếu nại lần hai đến cơ quan chuyên môn về lao động cấp tỉnh.',0,[['n451','Điều 7',7],['n451','Điều 15',15],['n451','Điều 25',25]]],
['kn','Trách nhiệm của công ty khi nhận khiếu nại','Thụ lý trong 7 ngày làm việc và thông báo bằng văn bản cho người khiếu nại và cơ quan chuyên môn về lao động cấp tỉnh. Giải quyết trong 30 ngày kể từ ngày thụ lý, vụ phức tạp tối đa 45 ngày. Tổ chức đối thoại, lập biên bản và lưu hồ sơ.',0,[['n451','Điều 17',17],['n451','Điều 18',18],['n451','Điều 20',20],['n451','Điều 23',23]]],

['nu','Bảo vệ lao động nữ mang thai và nuôi con nhỏ','Không bố trí làm đêm, làm thêm giờ, đi công tác xa khi mang thai từ tháng thứ 7 hoặc nuôi con dưới 12 tháng tuổi, trừ khi người nuôi con nhỏ đồng ý. Không sa thải hoặc đơn phương chấm dứt vì lý do kết hôn, mang thai, nghỉ thai sản, nuôi con dưới 12 tháng tuổi.',0,[['bl','Điều 137',137]]],
['nu','Nghỉ trong giờ làm của lao động nữ','Nghỉ 30 phút một ngày trong thời gian hành kinh, ít nhất 3 ngày làm việc một tháng. Nghỉ 60 phút một ngày khi nuôi con dưới 12 tháng tuổi. Vẫn hưởng đủ lương.',0,[['bl','Điều 137',137],['n145','Điều 80',80]]],
['ts','Thời gian nghỉ thai sản','Sinh con được nghỉ 6 tháng, sinh con thứ hai được nghỉ 7 tháng từ 01/07/2026. Có thể đi làm sớm sau khi nghỉ ít nhất 4 tháng, nếu có xác nhận sức khỏe và công ty đồng ý.',0,[['bl','Điều 139',139],['ds','Điều 14 và 29',14]]],
['ts','Lao động nam nghỉ khi vợ sinh con','Nghỉ 5 ngày làm việc khi sinh thường, 7 ngày khi phẫu thuật hoặc sinh con dưới 32 tuần. Vợ sinh con thứ hai thì được 10 ngày làm việc từ 01/07/2026.',0,[['bh','Điều 53',53],['ds','Điều 29',29]]],
['ts','Điều kiện và mức hưởng thai sản','Đóng BHXH bắt buộc từ đủ 6 tháng trong 12 tháng liền kề trước khi sinh. Mức hưởng một tháng bằng 100% bình quân lương đóng BHXH của 6 tháng gần nhất. Trợ cấp một lần bằng 2 lần mức tham chiếu cho mỗi con.',0,[['bh','Điều 50',50],['bh','Điều 58',58],['bh','Điều 59',59]]],
['ts','Khám thai, sảy thai','Khám thai tối đa 5 lần, mỗi lần không quá 2 ngày. Khi sảy thai hoặc phá thai, được nghỉ tối đa 10, 20, 40 hoặc 50 ngày tùy tuổi thai.',0,[['bh','Điều 51',51],['bh','Điều 52',52]]],

['bh','Người phải tham gia BHXH bắt buộc','Người có hợp đồng từ đủ 1 tháng, kể cả thỏa thuận mang tên khác nhưng có trả công và có quản lý, điều hành. Người làm không trọn thời gian cũng tham gia nếu lương tháng bằng hoặc cao hơn mức thấp nhất dùng để đóng.',0,[['bh','Điều 2',2]]],
['bh','Đăng ký tham gia BHXH','Nộp hồ sơ trong 30 ngày kể từ ngày người lao động thuộc diện tham gia.',0,[['bh','Điều 28',28]]],
['bh','Tiền lương làm căn cứ đóng','Gồm mức lương, phụ cấp và khoản bổ sung được trả thường xuyên, ổn định mỗi kỳ. Cao nhất bằng 20 lần mức tham chiếu, hiện là 50.600.000 đồng.',0,[['bh','Điều 31',31],['n158','Toàn văn',0]]],
['bh','Tỷ lệ đóng hằng tháng','Người lao động đóng 10,5%. Công ty đóng 21,5%, và 21,3% từ 01/02/2027 do quỹ tai nạn lao động còn 0,3% đến hết 31/12/2027. Người nghỉ không lương từ 14 ngày làm việc trong tháng thì không đóng BHXH tháng đó.',0,[['bh','Điều 33',33],['bh','Điều 34',34],['n424','Toàn văn',0]]],
['bh','Hạn đóng, chậm đóng và trốn đóng','Hạn đóng là ngày cuối cùng của tháng tiếp theo. Chậm hoặc trốn đóng phải nộp đủ, thêm 0,03% một ngày trên số tiền chậm, trốn đóng, và có thể bị xử phạt.',0,[['bh','Điều 34',34],['bh','Điều 40',40],['bh','Điều 41',41],['n274','Toàn văn',0]]],
['bh','Chế độ ốm đau','Điều kiện bình thường được nghỉ 30, 40 hoặc 60 ngày một năm tùy số năm đóng, tính theo ngày làm việc. Mức hưởng chung bằng 75% lương đóng BHXH.',0,[['bh','Điều 43',43],['bh','Điều 45',45]]],
['bh','Hạn nộp hồ sơ ốm đau, thai sản','Người lao động nộp cho công ty trong 45 ngày kể từ ngày trở lại làm việc. Công ty nộp cho cơ quan BHXH trong 7 ngày làm việc kể từ khi nhận đủ hồ sơ.',0,[['bh','Điều 48',48]]],
['bh','Trách nhiệm khi nộp hồ sơ BHXH trễ','Từ 01/03/2027, công ty nộp hồ sơ trễ phải giải trình bằng văn bản và bồi thường nếu gây thiệt hại cho người lao động.',0,[['l53','Toàn văn',0]],'2027-03-01',1],
['bh','Điều kiện hưởng lương hưu và BHXH một lần','Lương hưu cần đóng từ đủ 15 năm và đủ tuổi. BHXH một lần chỉ áp dụng cho các trường hợp luật liệt kê, gồm người có đóng trước 01/07/2025, sau 12 tháng không tham gia và chưa đủ 20 năm đóng.',0,[['bh','Điều 64',64],['bh','Điều 70',70]]],
['bh','Bảo hiểm thất nghiệp','Áp dụng cho hợp đồng từ đủ 1 tháng, không áp dụng khi thử việc. Mỗi bên đóng tối đa 1%. Mức lương đóng cao nhất bằng 20 lần lương tối thiểu tháng theo vùng, tức 114.000.000 đồng với Vùng I từ 01/01/2027.',0,[['vl','Điều 31',31],['vl','Điều 33',33],['vl','Điều 34',34]]],
['bh','Trợ cấp thất nghiệp','Người lao động cần đóng đủ 12 tháng trong 24 tháng trước khi nghỉ việc và nộp hồ sơ trong 3 tháng. Mức hưởng 60% bình quân lương đóng của 6 tháng gần nhất, trong 3 đến 12 tháng.',0,[['vl','Điều 38',38],['vl','Điều 39',39]]],
['bh','Kinh phí công đoàn','Công ty đóng 2% quỹ lương làm căn cứ đóng BHXH, chậm nhất ngày cuối cùng của tháng tiếp theo.',0,[['cd','Điều 29',29],['n105cd','Điều 4',4]]],

['tx','Biểu thuế từ tiền lương','Thu nhập tính thuế tháng đến 10 triệu đồng: 5%. Trên 10 đến 30 triệu: 10%. Trên 30 đến 60 triệu: 20%. Trên 60 đến 100 triệu: 30%. Trên 100 triệu: 35%.',0,[['tn','Điều 9',9]]],
['tx','Giảm trừ gia cảnh','15,5 triệu đồng một tháng cho bản thân và 6,2 triệu đồng một tháng cho mỗi người phụ thuộc. Mỗi người phụ thuộc chỉ được tính một lần cho một người nộp thuế.',0,[['tn','Điều 10',10]]],
['tx','Hạn đăng ký người phụ thuộc','Đăng ký và nộp hồ sơ chứng minh trước ngày 31/12 của năm tính thuế.',0,[['n253','Điều 48',48]]],
['tx','Khấu trừ thuế theo loại hợp đồng','Hợp đồng từ 3 tháng trở lên khấu trừ theo biểu lũy tiến. Không ký hợp đồng, hợp đồng dưới 3 tháng hoặc chi trả sau khi nghỉ việc thì khấu trừ 10% khi mỗi lần trả từ 5 triệu đồng, trừ trường hợp có cam kết đúng quy định.',0,[['n253','Điều 50',50]]],
['tx','Tiền làm đêm, làm thêm giờ và phép chưa nghỉ','Được miễn thuế trong giới hạn pháp luật lao động. Công ty phải lập bảng kê giờ và tiền làm đêm, làm thêm, rồi lưu tại công ty.',0,[['n253','Điều 26',26]]],
['tx','Tiền ăn, nhà ở và phụ cấp','Tiền ăn giữa ca bằng tiền không tính thuế đến 1,2 triệu đồng một tháng. Tiền nhà do công ty trả hộ tính vào thu nhập chịu thuế không quá 15% tổng thu nhập chịu thuế chưa gồm tiền nhà.',0,[['n253','Điều 8',8]]],

['at','Kế hoạch an toàn, vệ sinh lao động hằng năm','Công ty lập kế hoạch mỗi năm, lấy ý kiến tổ chức đại diện người lao động, và đánh giá nguy cơ tại nơi làm việc.',0,[['at','Điều 76',76],['t07','Toàn văn',0]]],
['at','Huấn luyện an toàn','Người lao động phải được huấn luyện trước khi làm việc và định kỳ. Người làm việc có yêu cầu nghiêm ngặt phải có thẻ an toàn.',0,[['at','Điều 14',14],['n44','Toàn văn',0]]],
['at','Khám sức khỏe định kỳ','Ít nhất 1 lần một năm, và 6 tháng một lần với việc nặng nhọc, độc hại, người khuyết tật, người chưa thành niên, người cao tuổi. Lao động nữ được khám chuyên khoa phụ sản.',0,[['at','Điều 21',21]]],
['at','Phương tiện bảo vệ cá nhân','Cấp phát đầy đủ, đúng chủng loại. Không được phát tiền thay cho hiện vật.',0,[['at','Điều 23',23]]],
['at','Quan trắc môi trường lao động','Đo các yếu tố có hại ít nhất 1 lần một năm và thông báo công khai kết quả cho người lao động.',0,[['at','Điều 18',18]]],
['at','Bồi thường, trợ cấp tai nạn lao động','Không do lỗi hoàn toàn của người lao động thì bồi thường ít nhất 1,5 tháng lương khi suy giảm 5 đến 10%, thêm 0,4 tháng cho mỗi 1% tiếp theo, và ít nhất 30 tháng khi từ 81% hoặc tử vong. Do lỗi của người lao động thì trợ cấp ít nhất 40% mức tương ứng.',0,[['at','Điều 38',38],['t28','Toàn văn',0],['t25','Toàn văn',0]]],
['at','Người làm an toàn và y tế tại công ty','Doanh nghiệp dưới 300 lao động ngoài các ngành nguy cơ cao cần ít nhất 1 người làm an toàn bán chuyên trách. Y tế cần ít nhất 1 người trình độ trung cấp, hoặc ký hợp đồng với cơ sở y tế đủ năng lực.',0,[['n39','Điều 36',36],['n39','Điều 37',37]]],
['at','Hồ sơ sức khỏe và sơ cứu','Lưu hồ sơ sức khỏe từng người. Mỗi bộ phận hoặc ca có ít nhất 1 người sơ cứu. Túi sơ cứu loại A dùng cho đến 25 người, loại B cho 26 đến 50 người, loại C cho 51 đến 150 người.',0,[['t58','Điều 7',7],['t58','Điều 8',8]],'2027-01-15'],
['at','Công việc có yêu cầu nghiêm ngặt về an toàn','Danh mục mới có công việc khám, chữa bệnh và chăm sóc người bệnh tại cơ sở y tế ở mục 20. Người làm các việc này cần được huấn luyện và cấp thẻ an toàn.',1,[['t27','Danh mục, mục 20',0]],'2027-01-01'],
['at','Nghề nặng nhọc, độc hại','Đối chiếu từng vị trí với danh mục để áp dụng đúng phép năm, khám sức khỏe 6 tháng và chế độ BHXH.',1,[['t11','Danh mục',0]]],
['at','Bệnh nghề nghiệp','Khám trước khi bố trí việc có yếu tố có hại và khám phát hiện bệnh nghề nghiệp định kỳ. Danh mục bệnh được hưởng BHXH có bệnh do phóng xạ, viêm gan B và viêm gan C.',1,[['t56','Toàn văn',0],['t60','Danh mục',0]],0,1],
['at','Kiểm định bình chịu áp lực','Từ 15/02/2027 áp dụng quy trình kiểm định mới cho bình có áp suất làm việc trên 0,7 bar. Kiểm định định kỳ 3 năm một lần, rút còn 2 năm hoặc 1 năm với bình cũ hoặc chứa chất ăn mòn. Giấy chứng nhận đã cấp trước đó được dùng đến hết hạn.',2,[['t36','Điều 3 đến 5 và quy trình I.4',3]],'2027-02-15',1],
['at','Sửa Luật An toàn, vệ sinh lao động','Từ 01/03/2027, tai nạn chết người phải khai báo thêm cho Công an cấp xã. Công ty chịu trách nhiệm về chất lượng huấn luyện an toàn.',0,[['l57','Toàn văn',0]],'2027-03-01'],

['pc','Cơ sở thuộc diện quản lý phòng cháy','Phòng khám từ 2 tầng hoặc từ 50 m² sàn, trụ sở doanh nghiệp từ 2 tầng hoặc từ 100 m² sàn thuộc Phụ lục I. Quy mô từ 3 tầng, hoặc từ 300 m² với phòng khám và 500 m² với trụ sở, thuộc Phụ lục II.',0,[['n105','Phụ lục I, II',0],['n347','Bản sửa đổi',0]],0,1],
['pc','Tự kiểm tra và báo cáo phòng cháy','Tự kiểm tra thường xuyên, ít nhất mỗi tháng một lần. Kiểm tra định kỳ 6 tháng một lần với cơ sở thuộc Phụ lục II, 1 năm một lần với cơ sở còn lại thuộc Phụ lục I. Báo cáo theo Mẫu PC04 trước 15/6 và trước 15/12.',0,[['n105','Điều 14',14],['n347','Bản sửa đổi',0]]],
['pc','Phương án và thực tập chữa cháy','Lập phương án chữa cháy, cứu nạn, cứu hộ của cơ sở và tổ chức thực tập ít nhất 1 lần một năm.',0,[['n105','Điều 15',15],['n105','Điều 16',16],['pc','Toàn văn',0]]],

['bx','Theo dõi liều chiếu xạ và sức khỏe','Đánh giá liều kế cá nhân ít nhất 3 tháng một lần, khám sức khỏe cho nhân viên bức xạ và lưu hồ sơ.',1,[['n332','Điều 5',5],['t59','Toàn văn',0]]],
['bx','Người phụ trách an toàn và giấy phép','Người phụ trách an toàn bức xạ phải có chứng chỉ. Hồ sơ gia hạn giấy phép trên 12 tháng nộp trước khi hết hạn ít nhất 45 ngày.',1,[['n332','Điều 35',35],['n332','Điều 51',51],['nt','Toàn văn',0]]],
['bx','Giờ làm của người vận hành CBCT','Tối đa 6 giờ một ngày tại vị trí có nguy cơ, nghỉ ít nhất 30 phút sau tối đa 3 giờ liên tục, ban đêm 45 phút. Phép năm ít nhất 14 ngày làm việc. X-quang răng trong miệng và toàn cảnh thuộc nhóm nguy cơ thấp.',1,[['t74','Điều 5',5],['t74','Điều 7',7]],'2027-02-01'],
['bx','Thời gian chuyển tiếp về giờ làm nhân viên bức xạ','Cơ sở đã được cấp phép trước 01/02/2027 có 6 tháng để rà soát phân loại công việc, giờ làm, nội quy và hợp đồng. Trong thời gian này không được giảm mức bảo vệ đang áp dụng.',1,[['t74','Điều 15',15]],'2027-02-01'],
['bx','Đào tạo an toàn bức xạ','Đào tạo lại 3 năm một lần. Giấy chứng nhận cấp trước 01/02/2027 được dùng đến hết 3 năm kể từ ngày cấp.',1,[['t75','Toàn văn',0]],'2027-02-01'],
['bx','Cơ quan cấp phép X-quang y tế','Từ 01/03/2027, UBND cấp tỉnh cấp, gia hạn và sửa đổi giấy phép. Giấy phép cũ được dùng đến khi hết hạn.',1,[['n450','Toàn văn',0]],'2027-03-01'],

['kb','Giấy phép hành nghề','Người khám, chữa bệnh phải có giấy phép hành nghề còn hiệu lực. Nộp hồ sơ gia hạn trước khi hết hạn ít nhất 60 ngày, kèm minh chứng cập nhật kiến thức y khoa.',1,[['kb','Toàn văn',0],['n96','Điều 18',18],['t32','Toàn văn',0]]],
['kb','Đăng ký hành nghề','Đăng ký người hành nghề trước khi người đó làm việc. Khi người hành nghề nghỉ việc, phòng khám báo cơ quan quản lý trong 3 ngày.',1,[['n96','Điều 27 đến 29',27]],0,1],
['kb','Tiêu chuẩn chất lượng cơ bản và tự đánh giá hằng năm','Phòng khám tự đánh giá chất lượng mỗi năm và công khai kết quả tại phòng khám. Từ 01/01/2027 dùng bộ tiêu chuẩn mới gồm cơ sở vật chất, nhân sự, thiết bị y tế và chuyên môn. Chỉ đạt khi mọi tiêu chuẩn áp dụng đều có.',1,[['t46','Điều 2 và Phụ lục',2],['kb','Điều 58',58]],'2027-01-01'],
['kb','Kiểm soát nhiễm khuẩn','Thực hiện khử khuẩn, tiệt khuẩn dụng cụ, vệ sinh tay và phòng ngừa phơi nhiễm cho nhân viên y tế.',1,[['t16','Toàn văn',0]]],
['kb','Khử khuẩn, tiệt khuẩn dụng cụ nha khoa','Dụng cụ đưa vào mô mềm hoặc xương phải tiệt khuẩn sau mỗi lần dùng hoặc bỏ. Tay khoan phải làm sạch và tiệt khuẩn giữa các người bệnh. Mỗi chu trình hấp được theo dõi bằng thông số máy và chỉ thị hóa học, chỉ thị sinh học ít nhất hằng tuần.',1,[['q4079','Mục V, VI và VII.2',0]]],
['kb','Chất thải y tế','Phân loại tại nơi phát sinh, thu gom, lưu giữ và bàn giao theo từng loại chất thải.',1,[['t20','Toàn văn',0]]],
['kb','Phòng, chống dịch bệnh','Phòng khám thực hiện trách nhiệm về phòng bệnh truyền nhiễm theo luật mới, áp dụng từ 01/07/2026.',1,[['pb','Toàn văn',0]]],
['kb','Sửa Luật Khám bệnh, chữa bệnh','Từ 01/03/2027 có thay đổi về thẩm quyền cấp giấy phép. Cần đọc văn bản trước khi làm thủ tục giấy phép sau ngày này.',1,[['l54','Toàn văn',0]],'2027-03-01',1],

['dl','Sự đồng ý của người có dữ liệu','Sự đồng ý phải tự nguyện, rõ ràng, theo từng mục đích và chứng minh được. Im lặng không được coi là đồng ý.',0,[['dl','Điều 9',9]]],
['dl','Dữ liệu ứng viên và nhân viên','Chỉ thu thập thông tin phục vụ tuyển dụng và quản lý lao động. Xóa dữ liệu của ứng viên không trúng tuyển, trừ khi có thỏa thuận khác.',0,[['dl','Điều 25',25]]],
['dl','Dữ liệu sức khỏe','Thông tin sức khỏe của nhân viên và bệnh nhân là dữ liệu nhạy cảm, cần có sự đồng ý khi xử lý, trừ trường hợp luật quy định khác, và cần biện pháp bảo vệ riêng.',0,[['dl','Điều 26',26]]],
['dl','Hồ sơ đánh giá tác động','Lập hồ sơ và gửi cơ quan chuyên trách trong 60 ngày kể từ ngày đầu tiên xử lý dữ liệu. Miễn trừ cho doanh nghiệp nhỏ không áp dụng khi trực tiếp xử lý dữ liệu nhạy cảm.',0,[['dl','Điều 21',21],['dl','Điều 38',38]]],
['dl','Thông báo vi phạm dữ liệu','Thông báo cho cơ quan chuyên trách trong 72 giờ kể từ khi phát hiện vi phạm có thể gây hại.',0,[['dl','Điều 23',23]]],
['dl','Nhân sự bảo vệ dữ liệu','Người phụ trách có trình độ từ cao đẳng và ít nhất 2 năm kinh nghiệm phù hợp, hoặc thuê tổ chức, cá nhân cung cấp dịch vụ.',0,[['n356','Điều 13',13]]],

['ph','Cách đọc mức phạt','Các mức dưới đây là mức với cá nhân. Công ty vi phạm bị phạt gấp 2 lần mức với cá nhân.',0,[['n283','Điều 7',7]]],
['ph','Vi phạm về hợp đồng và thử việc','Không giao kết bằng văn bản hoặc thử việc sai quy định với 1 đến 10 người: 2 đến 5 triệu đồng.',0,[['n283','Điều 15',15],['n283','Điều 16',16]]],
['ph','Trả lương thấp hơn mức tối thiểu','20 đến 30 triệu đồng với 1 đến 10 người, 30 đến 50 triệu với 11 đến 50 người, 50 đến 75 triệu với từ 51 người. Phải trả đủ phần thiếu và tiền lãi.',0,[['n283','Điều 23 khoản 3',23]]],
['ph','Vi phạm về làm thêm giờ và nội quy','Làm thêm quá số giờ luật định với 1 đến 10 người: 5 đến 10 triệu đồng. Không đăng ký nội quy: 5 đến 10 triệu đồng.',0,[['n283','Điều 24 khoản 4',24],['n283','Điều 25 khoản 2',25]]],
['ph','Vi phạm trong khám bệnh, chữa bệnh','Mức phạt riêng của lĩnh vực y tế đã thay đổi từ 15/05/2026. Tra theo từng hành vi trong văn bản gốc.',1,[['n90','Toàn văn',0]]]
];
/* [bên (l: người lao động, s: người sử dụng lao động), loại (q: quyền, t: trách nhiệm), mảng, tiêu đề, nội dung, trích dẫn, hiệu lực riêng] */
const R=[
['s','t','pk','Tự đánh giá chất lượng phòng khám','Mỗi năm phòng khám tự đánh giá theo tiêu chuẩn chất lượng cơ bản và công khai kết quả tại phòng khám. Bộ tiêu chuẩn mới áp dụng từ 01/01/2027.',[['kb','Điều 58',58],['t46','Điều 2 và Phụ lục',2]],'2027-01-01'],
['l','q','qh','Tự do chọn việc và được đối xử bình đẳng','Được tự do chọn việc làm, nơi làm việc và học nghề. Không bị phân biệt đối xử, cưỡng bức lao động hoặc quấy rối tình dục tại nơi làm việc. Không phải trả chi phí tuyển dụng.',[['bl','Điều 5',5],['bl','Điều 11',11]]],
['l','q','cb','Được trả lương đầy đủ, đúng hạn','Lương theo thỏa thuận, phù hợp trình độ và kỹ năng, không thấp hơn lương tối thiểu. Được tự quyết việc chi tiêu lương và được nhận bảng kê mỗi lần trả lương.',[['bl','Điều 5',5],['bl','Điều 90',90],['bl','Điều 94',94],['bl','Điều 95',95]]],
['l','q','cb','Được nghỉ và hưởng phúc lợi','Được nghỉ theo chế độ, nghỉ phép năm hưởng lương, nghỉ lễ tết, nghỉ việc riêng và hưởng phúc lợi tập thể. Khi nghỉ phép năm, được tạm ứng ít nhất bằng tiền lương của những ngày nghỉ.',[['bl','Điều 5',5],['bl','Điều 101',101],['bl','Điều 113',113]]],
['l','q','bx','Quyền về bảo hiểm xã hội','Được cấp sổ BHXH, hưởng các chế độ, nhận thông tin đóng hằng tháng qua phương tiện điện tử. Được yêu cầu công ty thực hiện đủ trách nhiệm, được khiếu nại, tố cáo và khởi kiện.',[['bh','Điều 10',10]]],
['l','q','se','Được làm việc trong điều kiện an toàn','Được biết về yếu tố nguy hiểm, được huấn luyện, trang bị bảo hộ, khám sức khỏe và khám bệnh nghề nghiệp. Được bố trí việc phù hợp sau khi điều trị ổn định do tai nạn lao động, bệnh nghề nghiệp.',[['at','Điều 6',6]]],
['l','q','se','Từ chối công việc nguy hiểm','Được từ chối hoặc rời nơi làm việc khi thấy rõ nguy cơ tai nạn đe dọa nghiêm trọng tính mạng, sức khỏe, vẫn hưởng đủ lương và không bị coi là vi phạm kỷ luật. Phải báo ngay cho người quản lý trực tiếp.',[['at','Điều 6',6],['bl','Điều 5',5]]],
['l','q','qh','Tham gia tổ chức đại diện và đối thoại','Được thành lập, gia nhập công đoàn hoặc tổ chức của người lao động tại doanh nghiệp, tham gia đối thoại, thương lượng tập thể, thực hiện quy chế dân chủ. Có quyền đình công theo quy định.',[['bl','Điều 5',5],['bl','Điều 170',170]]],
['l','q','qh','Đơn phương chấm dứt hợp đồng','Được nghỉ việc mà không cần nêu lý do nếu báo trước đúng hạn. Một số trường hợp không cần báo trước, ví dụ không được trả đủ hoặc đúng hạn lương, bị ngược đãi, bị quấy rối tình dục tại nơi làm việc.',[['bl','Điều 35',35]]],
['l','q','qh','Quyền của lao động nữ mang thai','Được đơn phương chấm dứt hoặc tạm hoãn hợp đồng khi cơ sở khám, chữa bệnh có thẩm quyền xác nhận làm tiếp sẽ ảnh hưởng xấu tới thai nhi. Phải thông báo cho công ty kèm xác nhận đó.',[['bl','Điều 138',138]]],
['l','q','hc','Quyền đối với dữ liệu cá nhân','Được biết việc xử lý dữ liệu của mình, đồng ý hoặc rút lại đồng ý, xem, yêu cầu chỉnh sửa, xóa hoặc hạn chế xử lý, khiếu nại và yêu cầu bồi thường theo quy định.',[['dl','Điều 4',4]]],
['l','q','se','Cung cấp thông tin về tai nạn tại nơi làm việc','Từ 01/03/2027, người lao động có thêm quyền cung cấp thông tin về vụ tai nạn cho cơ quan nhà nước hoặc tổ chức công đoàn.',[['l57','Sửa Điều 6',0]],'2027-03-01'],

['l','t','qh','Thực hiện hợp đồng và nội quy','Làm đúng hợp đồng, thỏa ước tập thể và thỏa thuận hợp pháp khác. Chấp hành kỷ luật, nội quy và sự quản lý, điều hành, giám sát của công ty.',[['bl','Điều 5',5]]],
['l','t','hc','Cung cấp thông tin trung thực khi ký hợp đồng','Cung cấp đúng họ tên, ngày sinh, giới tính, nơi cư trú, trình độ, xác nhận sức khỏe và thông tin khác liên quan trực tiếp đến việc ký hợp đồng mà công ty yêu cầu.',[['bl','Điều 16',16]]],
['l','t','se','Tuân thủ quy định an toàn','Chấp hành nội quy, quy trình an toàn. Sử dụng và bảo quản phương tiện bảo hộ đã được cấp. Báo kịp thời khi phát hiện nguy cơ sự cố, tai nạn, và tham gia cấp cứu, khắc phục theo phương án hoặc lệnh của người có thẩm quyền.',[['at','Điều 6',6]]],
['l','t','bx','Trách nhiệm về bảo hiểm xã hội','Đóng BHXH theo luật, kê khai chính xác, trung thực và theo dõi việc đóng của mình. Hoàn trả tiền đã hưởng không đúng khi có quyết định của cơ quan có thẩm quyền.',[['bh','Điều 11',11]]],
['l','t','qh','Bồi thường khi gây thiệt hại tài sản','Thiệt hại không nghiêm trọng do sơ suất, giá trị không quá 10 tháng lương tối thiểu vùng, thì bồi thường nhiều nhất 3 tháng lương. Mức khấu trừ không quá 30% lương thực trả mỗi tháng sau bảo hiểm bắt buộc và thuế.',[['bl','Điều 129',129],['bl','Điều 102',102]]],
['l','t','qh','Khi nghỉ việc trái luật','Không được trợ cấp thôi việc. Phải bồi thường nửa tháng lương và tiền lương của những ngày không báo trước, hoàn trả chi phí đào tạo nếu có theo hợp đồng đào tạo.',[['bl','Điều 40',40],['bl','Điều 62',62]]],
['l','t','hc','Bảo vệ và cung cấp đúng dữ liệu cá nhân','Tự bảo vệ dữ liệu của mình, tôn trọng dữ liệu của người khác và cung cấp dữ liệu đầy đủ, chính xác theo quy định, hợp đồng hoặc khi đã đồng ý.',[['dl','Điều 4',4]]],

['s','q','qh','Tuyển dụng và điều hành lao động','Được tuyển dụng, bố trí, quản lý, điều hành, giám sát lao động, khen thưởng và xử lý kỷ luật.',[['bl','Điều 6',6],['bl','Điều 11',11]]],
['s','q','hc','Yêu cầu thông tin khi ký hợp đồng','Được yêu cầu người lao động cung cấp thông tin trung thực liên quan trực tiếp đến việc ký hợp đồng. Khi công việc liên quan bí mật kinh doanh, được thỏa thuận bằng văn bản về việc bảo mật.',[['bl','Điều 16',16],['bl','Điều 21',21]]],
['s','q','qh','Đơn phương chấm dứt hợp đồng khi có căn cứ','Chỉ được chấm dứt trong các trường hợp luật liệt kê, ví dụ thường xuyên không hoàn thành công việc theo quy chế đánh giá hoặc tự ý bỏ việc từ 5 ngày làm việc liên tục, và phải báo trước nếu luật yêu cầu.',[['bl','Điều 36',36]]],
['s','q','qh','Yêu cầu bồi thường thiệt hại','Được yêu cầu người lao động bồi thường khi làm hư hỏng, làm mất tài sản. Khi quyết định mức bồi thường, phải xét lỗi, thiệt hại thực tế và hoàn cảnh của người lao động.',[['bl','Điều 129',129],['bl','Điều 130',130]]],
['s','q','qh','Thương lượng và tham gia tổ chức đại diện','Được gia nhập tổ chức đại diện người sử dụng lao động, yêu cầu thương lượng để ký thỏa ước tập thể, tham gia giải quyết tranh chấp và đóng cửa tạm thời nơi làm việc theo quy định.',[['bl','Điều 6',6]]],
['s','q','se','Yêu cầu chấp hành quy định an toàn','Được yêu cầu người lao động chấp hành nội quy, quy trình an toàn, khen thưởng hoặc kỷ luật theo kết quả thực hiện, và huy động người lao động tham gia ứng cứu khẩn cấp.',[['at','Điều 7',7]]],
['s','q','bx','Quyền về bảo hiểm xã hội','Được từ chối yêu cầu không đúng luật BHXH, tạm dừng đóng khi đủ điều kiện, được cơ quan BHXH hướng dẫn thủ tục, được khiếu nại, tố cáo và khởi kiện.',[['bh','Điều 12',12]]],

['s','t','qh','Thực hiện hợp đồng và tôn trọng người lao động','Làm đúng hợp đồng, thỏa ước và thỏa thuận hợp pháp. Tôn trọng danh dự, nhân phẩm, không phân biệt đối xử hoặc cưỡng bức lao động, và có giải pháp phòng, chống quấy rối tình dục.',[['bl','Điều 6',6],['bl','Điều 8',8]]],
['s','t','hc','Cung cấp thông tin trung thực khi ký hợp đồng','Nêu đúng về công việc, địa điểm, điều kiện làm việc, giờ làm, giờ nghỉ, an toàn, lương, cách trả lương, bảo hiểm và vấn đề khác liên quan trực tiếp mà người lao động yêu cầu.',[['bl','Điều 16',16]]],
['s','t','hc','Những việc không được làm khi ký hợp đồng','Không giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ. Không yêu cầu đặt cọc tiền hoặc tài sản để bảo đảm thực hiện hợp đồng. Không buộc làm việc để trả nợ cho công ty.',[['bl','Điều 17',17]]],
['s','t','cb','Trả lương trực tiếp, đầy đủ, đúng hạn','Không can thiệp vào việc chi tiêu lương của người lao động. Chỉ được khấu trừ lương để bồi thường thiệt hại tài sản, tối đa 30% lương thực trả mỗi tháng sau bảo hiểm bắt buộc và thuế.',[['bl','Điều 94',94],['bl','Điều 102',102]]],
['s','t','bx','Đóng bảo hiểm và làm hồ sơ cho người lao động','Đăng ký, đóng đủ BHXH, lập hồ sơ hưởng chế độ và phối hợp xác nhận thời gian đóng khi nghỉ việc. Bồi thường nếu không đóng hoặc đóng thiếu gây thiệt hại cho người lao động.',[['bh','Điều 13',13]]],
['s','t','se','Bảo đảm an toàn, vệ sinh lao động','Huấn luyện, trang bị bảo hộ, chăm sóc sức khỏe, bố trí người làm công tác an toàn, khai báo và báo cáo tai nạn. Không buộc người lao động làm tiếp khi nguy cơ nghiêm trọng chưa được khắc phục.',[['at','Điều 7',7]]],
['s','t','qh','Đối thoại và thực hiện quy chế dân chủ','Thiết lập cơ chế đối thoại, trao đổi với người lao động và tổ chức đại diện. Không phân biệt đối xử vì người lao động tham gia tổ chức đại diện.',[['bl','Điều 6',6],['bl','Điều 63',63],['bl','Điều 175',175]]],
['s','t','qh','Đào tạo và nâng cao tay nghề','Đào tạo, đào tạo lại, bồi dưỡng kỹ năng để duy trì hoặc chuyển đổi việc làm cho người lao động. Khi công ty chi trả đào tạo nâng cao, hai bên phải ký hợp đồng đào tạo nghề.',[['bl','Điều 6',6],['bl','Điều 62',62]]],
['s','t','qh','Khi chấm dứt hợp đồng trái luật','Phải nhận người lao động trở lại, trả lương và đóng bảo hiểm cho những ngày không được làm việc, và trả thêm ít nhất 2 tháng lương. Nếu người lao động không trở lại, còn phải trả trợ cấp thôi việc.',[['bl','Điều 41',41]]],
['s','t','hc','Bảo vệ dữ liệu của ứng viên và nhân viên','Chỉ thu thập thông tin phục vụ tuyển dụng và có sự đồng ý của ứng viên. Xóa dữ liệu khi không tuyển hoặc khi chấm dứt hợp đồng, trừ khi có thỏa thuận hoặc luật quy định khác. Phải cho nhân viên biết nếu giám sát bằng công nghệ.',[['dl','Điều 25',25]]],
['s','t','se','Không cản trở việc huấn luyện an toàn','Từ 01/03/2027, luật quy định rõ công ty phải tổ chức huấn luyện và không được cản trở người lao động tham gia huấn luyện an toàn.',[['l57','Sửa Điều 7',0]],'2027-03-01']
];
const CH=[
['2027-01-01',[['Lương tối thiểu Vùng I tăng lên 5.700.000 đồng/tháng và 27.400 đồng/giờ','n399',0],['Áp dụng danh mục mới về công việc có yêu cầu nghiêm ngặt về an toàn, có công việc khám, chữa bệnh','t27',1],['Áp dụng tiêu chuẩn chất lượng cơ bản cho phòng khám và cơ sở không phải bệnh viện','t46',1]]],
['2027-01-15',[['Áp dụng quy định mới về hồ sơ sức khỏe, người sơ cứu và túi sơ cứu','t58',0]]],
['2027-02-01',[['Quỹ tai nạn lao động giảm còn 0,3%, tổng tỷ lệ công ty đóng còn 21,3%','n424',0],['Giờ làm và phép năm riêng cho nhân viên bức xạ. Cơ sở đã có giấy phép được chuyển tiếp 6 tháng','t74',1],['Đào tạo lại an toàn bức xạ 3 năm một lần','t75',1]]],
['2027-02-15',[['Áp dụng quy trình kiểm định mới cho nồi hơi, bình chịu áp lực và chai chứa khí','t36',2]]],
['2027-03-01',[['Đổi cách ghi thông tin hai bên trong hợp đồng lao động','t37',0],['Thêm hai ngày nghỉ hưởng lương là 27/7 và 24/11, tổng cộng 13 ngày một năm','l52',0],['Nộp hồ sơ BHXH trễ phải giải trình, gây thiệt hại phải bồi thường','l53',0],['Đổi quy định khai báo tai nạn lao động chết người và trách nhiệm huấn luyện an toàn','l57',0],['Đổi quy định về giấy phép khám bệnh, chữa bệnh','l54',1],['UBND cấp tỉnh cấp giấy phép X-quang y tế','n450',1]]]
];
const CAL=[
[1,10,'Báo cáo công tác an toàn, vệ sinh lao động của năm trước','Nộp Sở Nội vụ và Sở Y tế',0,['t07','Toàn văn',0]],
[1,10,'Báo cáo tổng hợp tai nạn lao động cả năm trước','Nộp Sở Nội vụ',0,['n39','Điều 24',24]],
[1,15,'Báo cáo y tế lao động của năm trước','Báo cáo kỳ năm 2026 vẫn nộp trước 10/01/2027 theo quy định cũ',0,['t58','Điều 17',17]],
[1,15,'Báo cáo tham gia bảo hiểm thất nghiệp của năm trước','Nên hỏi lại nơi nộp trước khi gửi',0,['n374','Toàn văn',0],1],
[6,5,'Báo cáo sử dụng lao động 6 tháng đầu năm','Nên hỏi Sở Nội vụ về cách nộp, vì đăng ký lao động đã chuyển sang làm cùng hồ sơ BHXH',0,['n145','Điều 4',4]],
[6,15,'Báo cáo phòng cháy, chữa cháy','Mẫu PC04, áp dụng khi cơ sở thuộc diện quản lý',0,['n105','Điều 14',14]],
[7,5,'Báo cáo tai nạn lao động 6 tháng đầu năm','Nộp Sở Nội vụ',0,['n39','Điều 24',24]],
[9,30,'Bộ Nội vụ thông báo lịch nghỉ lễ, tết của năm sau','Công ty theo dõi để lập lịch nghỉ. Quy định áp dụng từ 01/03/2027',0,['l52','Điều 1 khoản 8',1]],
[11,20,'Báo cáo thực trạng an toàn bức xạ','Kỳ báo cáo từ 15/11 năm trước đến 14/11',1,['n332','Điều 22',22]],
[12,5,'Báo cáo sử dụng lao động cả năm','Nên hỏi Sở Nội vụ về cách nộp',0,['n145','Điều 4',4]],
[12,15,'Báo cáo phòng cháy, chữa cháy','Mẫu PC04, áp dụng khi cơ sở thuộc diện quản lý',0,['n105','Điều 14',14]],
[12,31,'Hoàn tất đăng ký người phụ thuộc của năm tính thuế','Gồm cả hồ sơ chứng minh',0,['n253','Điều 48',48]]
];
/* Ngày kiểm tra văn bản mới gần nhất. Chỉ đổi khi đã đọc được danh sách trên cổng Chính phủ. */
const CHK='2026-12-31';
/* Dự thảo: chưa phải luật, không đưa vào P, R, DOCS hay CH.
   [mảng, tên, nội dung đề xuất, tình trạng, cơ quan soạn, [[nhãn liên kết, địa chỉ]]] */
const DR=[
['hc','Sửa Nghị định 145/2020 hướng dẫn Bộ luật Lao động','Đề xuất báo cáo sử dụng lao động 6 tháng và hằng năm qua Nền tảng hợp đồng lao động điện tử, gửi Sở Nội vụ. Bản dự thảo tháng 7/2026 chưa thấy đề xuất về làm thêm giờ, kỷ luật hoặc đối thoại.','Đã hết hạn góp ý. Theo Quyết định 2559/QĐ-TTg, Bộ Nội vụ trình Chính phủ trước ngày 15/02/2027','Bộ Nội vụ',[['Trang dự thảo','https://chinhphu.vn/du-thao-vbqppl/du-thao-nghi-dinh-sua-doi-bo-sung-mot-so-dieu-cua-nghi-dinh-so-145-2020-nd-cp-ngay-14-12-2020-q-7877'],['Bản dự thảo','https://datafiles.chinhphu.vn/cpp/files/duthaovbpl/2026/Thang7/2.duthaonghidinh.pdf'],['Kế hoạch ban hành','https://thuvienphapluat.vn/van-ban/Lao-dong-Tien-luong/Quyet-dinh-2559-QD-TTg-2026-Ke-hoach-trien-khai-thi-hanh-Luat-Luu-tru-740581.aspx']]],
['hc','Sửa Nghị định 113/2025, Thông tư 05/2025 và Thông tư 06/2025 về lưu trữ','Sửa văn bản hướng dẫn Luật Lưu trữ theo Luật 52/2026. Chưa đọc được nội dung đề xuất cụ thể.','Theo kế hoạch, nghị định trình Chính phủ và hai thông tư ban hành trong tháng 12/2026, chưa thấy văn bản ban hành','Bộ Nội vụ',[['Kế hoạch ban hành','https://thuvienphapluat.vn/van-ban/Lao-dong-Tien-luong/Quyet-dinh-2559-QD-TTg-2026-Ke-hoach-trien-khai-thi-hanh-Luat-Luu-tru-740581.aspx']]],
['cb','Sửa các nghị định về thuế, có Nghị định 253/2026 về thuế thu nhập cá nhân','Dự thảo sửa Nghị định 320/2025 và một số nghị định thuế khác. Chưa đọc được phần đề xuất cụ thể về thuế thu nhập cá nhân.','Đang lấy ý kiến, đăng ngày 01/12/2026. Bản tổng hợp ý kiến góp ý đăng ngày 29/12/2026','Bộ Tài chính',[['Trang dự thảo','https://chinhphu.vn/du-thao-vbqppl/du-thao-nghi-dinh-sua-doi-bo-sung-mot-so-dieu-cua-nghi-dinh-so-320-2025-nd-cp-quy-dinh-chi-tiet-7970']]],
['bx','Sửa Nghị định 188/2025 hướng dẫn Luật Bảo hiểm y tế','Đang bàn về mức hỗ trợ đóng, cắt giảm giấy tờ, dùng dữ liệu điện tử và hợp đồng khám, chữa bệnh bảo hiểm y tế với cơ sở công và tư.','Đang chỉnh lý, theo thông báo ngày 24/11/2026','Bộ Y tế',[['Thư Viện Pháp Luật','https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-bao-2194-TB-BYT-2026-ket-luan-cuoc-hop-gop-y-du-thao-Nghi-dinh-sua-doi-Nghi-dinh-188-2025-ND-CP-735329.aspx']]]
];
/* Nhật ký, mới nhất ở trên: [ngày, nội dung]. Chỉ ghi ngày có thay đổi. */
const LOG=[
['2026-12-31','Bổ sung Thông tư 37/2026/TT-BNV về hợp đồng lao động (trước đây là dự thảo), Quyết định 4079/QĐ-BYT về tiệt khuẩn dụng cụ và Thông tư 36/2026/TT-BNV về kiểm định bình chịu áp lực.'],
['2026-12-30','Bổ sung Thông tư 46/2026/TT-BYT về tiêu chuẩn chất lượng cơ bản của phòng khám, có hiệu lực từ 01/01/2027.'],
['2026-12-29','Thêm mục Biểu mẫu với 6 mẫu hợp đồng, thỏa thuận và cam kết để tải về.'],
['2026-12-29','Theo dõi thêm 2 dự thảo: sửa Thông tư 10/2020 về hợp đồng lao động, và sửa các văn bản hướng dẫn về lưu trữ. Cập nhật tiến độ sửa Nghị định 145/2020 theo Quyết định 2559/QĐ-TTg.'],
['2026-12-28','Bổ sung Nghị định 451/2026 về giải quyết khiếu nại lao động, có hiệu lực từ 22/12/2026, và 2 nội dung liên quan.'],
['2026-12-28','Lập trang với 59 văn bản, 100 điều luật theo mảng công việc, phần quyền và trách nhiệm, và 3 dự thảo đang theo dõi.']
];
/* Biểu mẫu tải về: [mảng, tên, mô tả, áp dụng như DOCS, tệp trong bieu-mau/, [[văn bản liên quan, 'Điều N', N]]]. Chỉ đăng bản trống, không có thông tin cá nhân, tên công ty, mức lương. */
const BM=[
['qh','Hợp đồng thử việc','Dùng khi nhận người vào thử việc. Có thời hạn, công việc, lương thử việc và các khoản hỗ trợ.',0,'hop-dong-thu-viec.docx',[['bl','Điều 24',24]]],
['hc','Hợp đồng lao động lần 1, khối văn phòng','Hợp đồng xác định thời hạn 1 năm. Có lương, phụ cấp, các khoản hỗ trợ và bảo hiểm.',0,'hop-dong-lao-dong-lan-1.docx',[['bl','Điều 21',21],['t10','Điều 3',3]]],
['hc','Hợp đồng lao động lần 1, bác sĩ','Hợp đồng xác định thời hạn 1 năm cho bác sĩ. Có thêm bàn giao ca điều trị và hoa hồng theo doanh thu.',1,'hop-dong-lao-dong-bac-si-lan-1.docx',[['bl','Điều 21',21],['t10','Điều 3',3]]],
['pk','Thỏa thuận bác sĩ','Ký kèm hợp đồng của bác sĩ. Nêu trách nhiệm chuyên môn, phối hợp điều trị và bàn giao khi nghỉ việc.',1,'thoa-thuan-bac-si.docx',[['kb']]],
['pk','Hợp đồng dịch vụ với bác sĩ bán thời gian','Dùng khi thuê bác sĩ theo dịch vụ chuyên môn, tính phí theo tỷ lệ doanh thu.',1,'hop-dong-dich-vu-bac-si.docx',[['kb']]],
['hc','Bản cam kết bảo mật thông tin','Ký kèm hợp đồng. Nêu việc sử dụng dữ liệu cá nhân của nhân viên và giữ bí mật thông tin công ty.',0,'cam-ket-bao-mat-thong-tin.docx',[['dl'],['bl','Điều 21',21]]]
];
