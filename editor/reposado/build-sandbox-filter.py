"""Generate the x86_64 seccomp filter consumed by Bubblewrap."""
from pathlib import Path
import struct
import sys

load = 0x20
jeq = 0x15
jge = 0x35
jset = 0x45
ret = 0x06
deny = 0x00050001
not_implemented = 0x00050026
allow = 0x7fff0000
kill = 0x80000000

instructions = [
    (load, 0, 0, 4),  # seccomp_data.arch
    (jeq, 1, 0, 0xc000003e),  # AUDIT_ARCH_X86_64
    (ret, 0, 0, kill),
    (load, 0, 0, 0),  # seccomp_data.nr
    (jge, 0, 1, 0x40000000),  # x32 ABI
    (ret, 0, 0, not_implemented),
]
# Prevent namespace re-entry, changing mounts, and cross-process interfaces.
syscalls = {
    "ptrace": 101, "pivot_root": 155, "chroot": 161, "mount": 165,
    "umount2": 166, "unshare": 272, "open_by_handle_at": 304, "setns": 308,
    "bpf": 321, "userfaultfd": 323, "open_tree": 428, "move_mount": 429,
    "fsopen": 430, "fsconfig": 431, "fsmount": 432, "fspick": 433,
    "mount_setattr": 442,
}
for number in syscalls.values():
    instructions.extend([(jeq, 0, 1, number), (ret, 0, 0, deny)])

instructions.extend([
    (jeq, 0, 1, 435),  # clone3: make libc use clone
    (ret, 0, 0, not_implemented),
    (jeq, 0, 3, 56),  # clone
    (load, 0, 0, 16),  # seccomp_data.args[0], low 32 bits
    (jset, 0, 1, 0x7e020000),  # CLONE_NEW* flags
    (ret, 0, 0, deny),
    (ret, 0, 0, allow),
])
Path(sys.argv[1]).write_bytes(
    b"".join(struct.pack("<HBBI", *insn) for insn in instructions)
)
