#!/usr/bin/env python3
"""يتحقق أن public/index.html مطابق تمامًا لما يُبنى من src/parts."""
import os,subprocess,sys
sys.exit(subprocess.call([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),"build.py"),"--check"]))
