# Nghị định 13/2023/NĐ-CP — Bảo vệ dữ liệu cá nhân

- **Source**: Chính phủ Việt Nam, ban hành 17/04/2023, hiệu lực 01/07/2023
- **Last verified**: 2026-04-23
- **Official URL**: https://vbpl.vn (Cổng thông tin điện tử về văn bản pháp luật)

## Scope
Bảo vệ dữ liệu cá nhân của công dân Việt Nam, áp dụng cho mọi tổ chức xử lý dữ liệu cá nhân — bao gồm cả tổ chức nước ngoài xử lý dữ liệu công dân VN.

## Applicability
- Doanh nghiệp thu thập / xử lý / lưu trữ dữ liệu cá nhân tại Việt Nam
- Doanh nghiệp nước ngoài cung cấp dịch vụ tại Việt Nam
- Cơ quan nhà nước xử lý dữ liệu cá nhân

## Key Requirements

1. **Sự đồng ý rõ ràng** — chủ thể dữ liệu phải đồng ý trước khi xử lý (trừ các trường hợp ngoại lệ tại Điều 17).
2. **Đánh giá tác động xử lý dữ liệu cá nhân** (Data Protection Impact Assessment) — bắt buộc với các hoạt động xử lý có rủi ro cao; phải nộp hồ sơ cho Bộ Công an trong 60 ngày kể từ khi bắt đầu xử lý.
3. **Chuyển dữ liệu qua biên giới** — phải lập hồ sơ đánh giá tác động và gửi Bộ Công an (Điều 25).
4. **Bảo mật** — mã hoá, kiểm soát truy cập, lưu log hoạt động xử lý.
5. **Quyền của chủ thể dữ liệu** — quyền biết, đồng ý, rút lại đồng ý, xóa, truy cập, chỉnh sửa, hạn chế xử lý, phản đối, khiếu nại.
6. **Thông báo vi phạm** — thông báo cho Bộ Công an trong 72 giờ kể từ khi phát hiện.

## Non-compliance risk
- Phạt tiền theo Nghị định xử phạt hành chính tương ứng (mức phạt cao nhất có thể lên tới 5% doanh thu năm trước cho vi phạm nghiêm trọng — đang được bổ sung qua dự thảo Luật Bảo vệ DLCN).
- Đình chỉ hoạt động xử lý dữ liệu.
- Rủi ro uy tín + trách nhiệm dân sự với chủ thể dữ liệu.

## Practical implications for the ITBA flow

- Mọi initiative thu thập dữ liệu cá nhân mới → `NODE_IMPACT_RISK_ANALYZER` phải gắn compliance requirement DPIA vào báo cáo.
- `NODE_SRS_BUILDER` phải thêm NFR về mã hoá dữ liệu + audit log.
- `NODE_SOLUTION_PROPOSER` phải lọc bỏ giải pháp không hỗ trợ data residency / cross-border controls.

## Related

- Nghị định 53/2022/NĐ-CP — Luật An ninh mạng (data localization cho các dịch vụ quan trọng).
- Dự thảo Luật Bảo vệ dữ liệu cá nhân 2024 (dự kiến hiệu lực 2025) — sẽ thay thế/mở rộng Nghị định 13.
