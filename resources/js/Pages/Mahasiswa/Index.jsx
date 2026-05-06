import { useState } from "react";
import { router, Head } from "@inertiajs/react";

export default function Index({ mahasiswa }) {
    const [form, setForm] = useState({
        nama: "",
        nim: "",
        jurusan: "",
    });

    function submit(e) {
        e.preventDefault();

        router.post("/mahasiswa", form, {
            onSuccess: () => {
                setForm({
                    nama: "",
                    nim: "",
                    jurusan: "",
                });
            },
        });
    }

    function hapus(id) {
        router.delete(`/mahasiswa/${id}`);
    }

    return (
        <div style={styles.container}>
            <Head title="Data Mahasiswa" />

            <h1 style={styles.title}>Data Mahasiswa</h1>

            <form onSubmit={submit} style={styles.form}>
                <input
                    style={styles.input}
                    placeholder="Nama"
                    value={form.nama}
                    onChange={(e) =>
                        setForm({ ...form, nama: e.target.value })
                    }
                />

                <input
                    style={styles.input}
                    placeholder="NIM"
                    value={form.nim}
                    onChange={(e) =>
                        setForm({ ...form, nim: e.target.value })
                    }
                />

                <input
                    style={styles.input}
                    placeholder="Jurusan"
                    value={form.jurusan}
                    onChange={(e) =>
                        setForm({ ...form, jurusan: e.target.value })
                    }
                />

                <button type="submit" style={styles.button}>
                    Simpan
                </button>
            </form>

            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>Nama</th>
                        <th style={styles.th}>NIM</th>
                        <th style={styles.th}>Jurusan</th>
                        <th style={styles.th}>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {mahasiswa.map((m) => (
                        <tr key={m.id}>
                            <td style={styles.td}>{m.nama}</td>
                            <td style={styles.td}>{m.nim}</td>
                            <td style={styles.td}>{m.jurusan}</td>
                            <td style={styles.td}>
                                <button
                                    onClick={() => hapus(m.id)}
                                    style={styles.deleteButton}
                                >
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

const styles = {
    container: {
        padding: "40px",
        fontFamily: "Arial, sans-serif",
    },
    title: {
        fontSize: "28px",
        fontWeight: "bold",
        marginBottom: "20px",
    },
    form: {
        display: "flex",
        gap: "10px",
        marginBottom: "25px",
    },
    input: {
        padding: "10px",
        width: "220px",
        border: "1px solid #ccc",
        borderRadius: "4px",
        fontSize: "14px",
    },
    button: {
        padding: "10px 20px",
        backgroundColor: "#4f46e5",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        fontSize: "14px",
    },
    table: {
        borderCollapse: "collapse",
        width: "700px",
        marginTop: "10px",
    },
    th: {
        border: "1px solid #ddd",
        padding: "10px",
        backgroundColor: "#f3f4f6",
        textAlign: "left",
        fontWeight: "bold",
    },
    td: {
        border: "1px solid #ddd",
        padding: "10px",
    },
    deleteButton: {
        padding: "7px 14px",
        backgroundColor: "#ef4444",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
    },
};