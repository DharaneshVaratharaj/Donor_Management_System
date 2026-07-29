export default function AdminSupportPage({
  form,
  setForm,
  onSubmit,
  message,
  complaints,
  t,
  formatValue,
  createEmailLink,
  sanitizePhone,
  activeSupport,
}) {
  const updateForm = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  return (
    <section className="panel support-page">
      <h2>Admin Support</h2>
      <p className="meta-text">
        Select your role and submit a complaint if you are facing any issue.
      </p>
      <p className="meta-text">
        {t("active_support")}: <strong>{activeSupport || t("not_logged_in")}</strong>
      </p>

      <form className="form-grid support-form" onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={updateForm("name")}
        />
        <input
          type="text"
          placeholder="Mobile Number"
          value={form.mobile}
          onChange={updateForm("mobile")}
        />
        <select value={form.userType} onChange={updateForm("userType")}>
          <option value="patient">{t("role_patient")}</option>
          <option value="donor">{t("role_donor")}</option>
          <option value="hospital">{t("role_hospital")}</option>
        </select>
        <input
          type="email"
          placeholder={t("optional_gmail_placeholder")}
          value={form.email}
          onChange={updateForm("email")}
        />
        <textarea
          rows="4"
          placeholder="Write your complaint"
          value={form.details}
          onChange={updateForm("details")}
        />
        <button type="submit">Send Complaint</button>
      </form>

      {message ? <p className="meta-text">{message}</p> : null}

      <h3>Complaint List</h3>
      {complaints.length === 0 ? (
        <p className="meta-text">No complaints submitted yet.</p>
      ) : (
        <div className="details-table-wrap">
          <table className="details-table support-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Role</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Complaint</th>
                <th>Status</th>
                <th>Created</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((complaint, index) => (
                <tr key={complaint.id}>
                  <td>{index + 1}</td>
                  <td>{complaint.name}</td>
                  <td>
                    {complaint.userType === "donor"
                      ? t("role_donor")
                      : complaint.userType === "hospital"
                        ? t("role_hospital")
                        : t("role_patient")}
                  </td>
                  <td>{complaint.mobile}</td>
                  <td>{formatValue(complaint.email)}</td>
                  <td className="complaint-text">{complaint.details}</td>
                  <td>
                    <span className="status rejected">{complaint.status}</span>
                  </td>
                  <td>{complaint.createdAt}</td>
                  <td>
                    <div className="contact-actions">
                      {complaint.email ? (
                        <a
                          className="mini-btn link-btn"
                          href={createEmailLink(
                            [complaint.email],
                            "Admin Support Complaint",
                            complaint.details,
                          )}
                        >
                          {t("send_email")}
                        </a>
                      ) : null}
                      {complaint.mobile ? (
                        <a
                          className="mini-btn link-btn"
                          href={`sms:${sanitizePhone(complaint.mobile)}`}
                        >
                          {t("send_sms")}
                        </a>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
