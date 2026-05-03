import os
from os.path import expanduser, join, normpath

from SCons.Script import Import

Import("env")

home = expanduser("~")
xtensa_bin = normpath(join(home, ".platformio", "packages", "toolchain-xtensa-esp32", "bin"))
if os.path.isdir(xtensa_bin):
    env.PrependENVPath("PATH", xtensa_bin)
else:
    print("Warning: Xtensa toolchain bin directory not found:", xtensa_bin)
